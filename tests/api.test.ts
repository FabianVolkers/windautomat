import { test, beforeAll, expect, describe } from "bun:test";
import { JSONRPCClient } from "json-rpc-2.0";
import { type ZodFirstPartySchemaTypes, type ZodObject } from "zod";

let client: JSONRPCClient;

beforeAll(async () => {
  client = new JSONRPCClient((jsonRPCRequest) =>
    fetch("http://localhost:8000/json-rpc", {
      method: "POST",
      headers: {
        "content-type": "application/json"
      },
      body: JSON.stringify(jsonRPCRequest)
    }).then((response) => {
      if (response.status === 200) {
        // Use client.receive when you received a JSON-RPC response.
        return response.json().then((jsonRPCResponse: any) => client.receive(jsonRPCResponse));
      } else if (jsonRPCRequest.id !== undefined) {
        return Promise.reject(new Error(response.statusText));
      }
    })
  );
});

const resources = [
  ["machine"],
  ["application"],
  ["deployment"],
  //   ["config"],
  ["hypervisor"],
  //   ["task"],
  ["operatingSystem"]
];
const methodVerbs = ["getOne", "getMany", "create", "update", "delete"];

const skips = ["updateTask"];

describe.each(resources)("%s has required test modules", async (resource) => {
  const resourceTitleCase = resource.charAt(0).toUpperCase() + resource.slice(1);
  describe.each(methodVerbs)(`%s${resourceTitleCase} dependencies exists`, (verb) => {
    describe.skipIf(skips.includes(`${verb}${resourceTitleCase}`))("", async () => {
      test.each(["input", "output"])(`${resource}s.${verb}.%s.json exists`, (direction) => {
        expect(async () => {
          await import(`../src/modules/${resource}s/__tests__/data/${resource}s.${verb}.${direction}.json`);
        }).not.toThrow();
      });

      const verbTitleCase = verb.charAt(0).toUpperCase() + verb.slice(1);

      test(`${resource}${verbTitleCase}DTOSchema exists`, () => {
        let dtoSchema;
        expect(async () => {
          dtoSchema = (await import(`../src/modules/${resource}s/${resource}s.schema`))[
            `${resource}${verbTitleCase}DTOSchema`
          ];
        }).not.toThrow();

        expect(dtoSchema).not.toBeUndefined();
      });
    });
  });
});

describe.each(resources)("%s CRUD", async (resource) => {
  const resourceTitleCase = resource.charAt(0).toUpperCase() + resource.slice(1);

  describe.each(methodVerbs)(`%s${resourceTitleCase}`, async (verb) => {
    const verbTitleCase = verb.charAt(0).toUpperCase() + verb.slice(1);

    let methodName;
    if (["getOne", "getMany"].includes(verb)) {
      methodName = `get${resourceTitleCase}${verb == "getMany" ? "s" : ""}`;
    } else {
      methodName = `${verb}${resourceTitleCase}`;
    }

    const resourceModule = `../src/modules/${resource}s`;
    const schema = await import(`${resourceModule}/${resource}s.schema`);
    const resourceSchema = schema[`${resource}Schema`];

    test.skipIf(skips.includes(methodName))("Correct request works", async () => {
      const methodInput = (await import(`${resourceModule}/__tests__/data/${resource}s.${verb}.input.json`))
        .params;
      const methodOutput = (await import(`${resourceModule}/__tests__/data/${resource}s.${verb}.output.json`))
        .result;

      let res = await client.request(methodName, methodInput);

      expect(res).not.toBeUndefined();
      const resObj = Array.isArray(res) ? res[0] : res;
      if (verb !== "delete") {
        expect(resourceSchema.parse(resObj)).toEqual(resObj);
      }

      if (verb === "create") {
        delete res.id;
        delete methodOutput.id;
      }
      expect(res).toEqual(methodOutput);
    });

    // TODO: implement fuzzing test
    // look at dto and generate extreme type variants as well as incorrect types to send
    test.skip("Incorrect DTO rejects", async () => {
      const dtoSchema: ZodObject<any> = (await import(`../src/modules/${resource}s/${resource}s.schema`))[
        `${resource}${verbTitleCase}DTOSchema`
      ];

      const invalidDTO = {};

      for (const [key, schema] of Object.entries(dtoSchema.shape)) {
        let typeDef;
        if (schema.unwrap) {
          const innerSchema = schema.unwrap();
          if (innerSchema._def.innerType) {
            typeDef = innerSchema._def.innerType._def;
          } else {
            typeDef = (schema.unwrap() as ZodFirstPartySchemaTypes)._def;
          }
        } else if (schema._def.innerType) {
          typeDef = schema._def.innerType._def;
        } else {
          typeDef = (schema as ZodFirstPartySchemaTypes)._def;
        }

        console.log(typeDef);

        console.log(key, typeDef.typeName);
      }
    });
  });
});

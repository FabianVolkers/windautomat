import { test, beforeAll, expect, describe } from "bun:test";
import { JSONRPCClient } from "json-rpc-2.0";
import { machineSchema } from "../src/modules/machines/machines.schema";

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
  ["config"],
  ["hypervisor"],
  ["task"],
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
    let methodName;
    if (["getOne", "getMany"].includes(verb)) {
      methodName = `get${resourceTitleCase}${verb == "getMany" ? "s" : ""}`;
    } else {
      methodName = `${verb}${resourceTitleCase}`;
    }
    test.skipIf(skips.includes(methodName))("Correct request works", async () => {
      const resourceModule = `../src/modules/${resource}s`;
      const methodInput = (await import(`${resourceModule}/__tests__/data/${resource}s.${verb}.input.json`))
        .params;
      const methodOutput = (await import(`${resourceModule}/__tests__/data/${resource}s.${verb}.output.json`))
        .result;
      const schema = await import(`${resourceModule}/${resource}s.schema`);
      const resourceSchema = schema[`${resource}Schema`];
      const resourceSchemaDB = schema[`${resource}SchemaDB`];

      let res = await client.request(methodName, methodInput);

      expect(res).not.toBeUndefined();
      const resObj = Array.isArray(res) ? res[0] : res;
      if (verb !== "delete") {
        let schemaToParse = resourceSchemaDB && verb !== "getOne" ? resourceSchemaDB : resourceSchema;

        expect(schemaToParse.parse(resObj)).toEqual(resObj);
      }

      if (verb === "create") {
        delete res.id;
        delete methodOutput.id;
      }
      expect(res).toEqual(methodOutput);
    });
  });
});

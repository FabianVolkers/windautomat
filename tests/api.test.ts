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
const methodVerbs = ["getOne", "getMulti", "create", "update", "delete"];

describe.each(resources)("%s has required test modules", async (resource) => {
  const resourceTitleCase = resource.charAt(0).toUpperCase() + resource.slice(1);
  describe.each(methodVerbs)(`%s${resourceTitleCase} dependencies exists`, (verb) => {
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

describe.each(resources)("%s CRUD", async (resource) => {
  const resourceTitleCase = resource.charAt(0).toUpperCase() + resource.slice(1);

  test.each(methodVerbs)(`%s${resourceTitleCase}`, async (verb) => {
    let methodName;
    if (["getOne", "getMulti"].includes(verb)) {
      methodName = `get${resourceTitleCase}${verb == "getMulti" ? "s" : ""}`;
    } else {
      methodName = `${verb}${resourceTitleCase}`;
    }

    const resourceModule = `../src/modules/${resource}s`;
    const methodInput = (await import(`${resourceModule}/__tests__/data/${resource}s.${verb}.input.json`))
      .params;
    const methodOutput = (await import(`${resourceModule}/__tests__/data/${resource}s.${verb}.output.json`))
      .result;
    const resourceSchema = (await import(`${resourceModule}/${resource}s.schema`))[`${resource}Schema`];

    let res = await client.request(methodName, methodInput);

    expect(res).not.toBeUndefined();
    const resObj = Array.isArray(res) ? res[0] : res;
    expect(resourceSchema.parse(resObj)).toEqual(resObj);
    if (verb === "create") {
      delete res.id;
      delete methodOutput.id;
    }
    expect(res).toEqual(methodOutput);
  });

  //   const getMethodName = `get${resourceTitleCase}s`;
  //   const getMethodOutput = await import(
  //     `../src/modules/${resource}s/__tests__/data/${resource}s.get.output.json`
  //   );
  //   const resourceSchema = (await import(`../src/modules/${resource}s/${resource}s.schema`))[
  //     `${resource}Schema`
  //   ];
  //   test(getMethodName, async () => {
  //     const res = await client.request(getMethodName, {});
  //     expect(res.length > 0);
  //     expect(resourceSchema.parse(res[0])).toEqual(res[0]);
  //   });

  //   test.skip("getMachines", async () => {
  //     const res = await client.request("getMachines", {});

  //     expect(res.length > 0);
  //     expect(machineSchema.parse(res[0])).toEqual(res[0]);
  //   });

  //   test.skip("createMachine", async () => {
  //     const machineDTO = (await import("../src/modules/machines/__tests__/data/machines.create.input.json"))
  //       .params;

  //     const res = await client.request("createMachine", machineDTO);
  //   });
});

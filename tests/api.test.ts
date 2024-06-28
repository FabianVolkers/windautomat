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
const methodVerbs = ["get", "create", "update", "delete"];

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
  //   test.each(["get", "create", "update", "delete"])("%s output.json exists", (verb) => {
  //     const resourceTitleCase = resource.charAt(0).toUpperCase() + resource.slice(1);
  //     const methodName = `${verb}${resourceTitleCase}`;
  //     expect(async () => {
  //       await import(`../src/modules/${resource}s/__tests__/data/${resource}s.${verb}.output.json`);
  //     }).not.toThrow();
  //   });

  //   test.each(["get", "create", "update", "delete"])("%s input.json exists", (verb) => {
  //     const resourceTitleCase = resource.charAt(0).toUpperCase() + resource.slice(1);
  //     const methodName = `${verb}${resourceTitleCase}`;
  //     expect(async () => {
  //       await import(`../src/modules/${resource}s/__tests__/data/${resource}s.${verb}.input.json`);
  //     }).not.toThrow();
  //   });
  // const getMethodName = `get${resourceTitleCase}s`
  // test(`${getMethodName} test files exist`, () => {
  //     expect(async () => {
  //         await import(`../src/modules/${resource}s/__tests__/data/${resource}s.get.output.json`)
  //     }).not.toThrow()
  // })
});

describe.each(resources)("%s CRUD", async (resource) => {
  const resourceTitleCase = resource.charAt(0).toUpperCase() + resource.slice(1);

  test.each(methodVerbs)(`%s${resourceTitleCase}`, async (verb) => {
    const methodName = `${verb}${resourceTitleCase}s`;
  });

  const getMethodName = `get${resourceTitleCase}s`;
  const getMethodOutput = await import(
    `../src/modules/${resource}s/__tests__/data/${resource}s.get.output.json`
  );
  const resourceSchema = (await import(`../src/modules/${resource}s/${resource}s.schema`))[
    `${resource}Schema`
  ];
  test(getMethodName, async () => {
    const res = await client.request(getMethodName, {});
    expect(res.length > 0);
    expect(resourceSchema.parse(res[0])).toEqual(res[0]);
  });

  test.skip("getMachines", async () => {
    const res = await client.request("getMachines", {});

    expect(res.length > 0);
    expect(machineSchema.parse(res[0])).toEqual(res[0]);
  });

  test.skip("createMachine", async () => {
    const machineDTO = (await import("../src/modules/machines/__tests__/data/machines.create.input.json"))
      .params;

    const res = await client.request("createMachine", machineDTO);
  });
});

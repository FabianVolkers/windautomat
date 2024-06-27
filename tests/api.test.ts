import { test, beforeAll, expect } from "bun:test";
import { JSONRPCClient, type JSONRPCResponse } from "json-rpc-2.0";
import { machineSchema } from "../src/modules/machines/machines.schema";

let client: JSONRPCClient;
beforeAll(() => {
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

test("getMachines", async () => {
  const res = await client.request("getMachines", {});

  expect(res.length > 0);
  expect(machineSchema.parse(res[0])).toEqual(res[0]);
});

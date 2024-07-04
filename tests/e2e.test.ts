import { test, beforeAll, expect, describe } from "bun:test";
import { JSONRPCClient } from "json-rpc-2.0";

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

async function waitForTaskFinish(taskId: string) {
  return await new Promise((resolve) => {
    const interval = setInterval(async () => {
      console.log("In interval");
      const [task] = await client.request("getTasks", {
        id: taskId
      });
      console.log(task);
      if (!["running", "scheduled"].includes(task.status)) {
        resolve(task.status);
        clearInterval(interval);
      }
    }, 2000);
  });
}

test("checkForUpdate task is executed on target host", async () => {
  const startTime = Date.now();
  const machineId = "359d887e-40a7-43c0-8ef2-5db9438645b8";
  const taskId = await client.request("scheduleTask", {
    machine_id: machineId,
    options: {
      command: "checkForUpdate",
      operating_system_id: "d6053b87-ca8d-4604-8b17-712bc4c88fac"
    }
  });

  const taskStatus = await waitForTaskFinish(taskId);

  const endTime = Date.now();

  expect(taskStatus === "success");

  const machine = await client.request("getMachine", { id: machineId });

  console.log(machine);

  const lastUpdateCheck = new Date(machine.last_update_check);

  expect(lastUpdateCheck).toBeWithin(startTime, endTime);
  // const start time = now
  // schedule checkForUpdate
  // wait for task to finish
  // const end time = now
  // expect machine.lastUpdateCheck to be within startTime and endTime
});

test.skip("performUpdate task is executed on target host", async () => {
  const res = await client.request("scheduleTask", {});

  const taskId = res.id;
  let tmuxSession: string | undefined = undefined;

  const interval = setInterval(async () => {
    const task = await client.request("getTask", {
      id: taskId
    });

    tmuxSession = task.options.tmux_session_id;

    if (!["running", "scheduled"].includes(task.status)) {
      clearInterval(interval);
    }
  }, 2000);

  const sessionLogFile = Bun.file(`${Bun.env.TMUX_SESSIONS_LOG_DIR}/${tmuxSession}`);

  expect(await sessionLogFile.exists());

  // read log file, expect apt output
});

// start instance on self-hosted runner

// schedule checkForUpdate --> wait for task to be completed --> check if log file exists

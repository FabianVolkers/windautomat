import { afterAll, beforeAll, describe, expect, test } from "bun:test";
import { setLogger } from "../../../logger";
import { loadInitialConfig, reloadConfig } from "../../../config";

import { setFeatureFlags } from "../../../helpers/featureFlags";

let taskId: string | undefined;

beforeAll(async () => {
  setLogger("test");
  setFeatureFlags({
    MOD_DISABLE_BITWARDEN: "YES"
  });
  await loadInitialConfig();
  await reloadConfig({
    BITWARDEN_ACCESS_TOKEN: "supersecret",
    POSTGRES_USER: "windautomat",
    POSTGRES_DATABASE: "windautomat",
    POSTGRES_PASSWORD: "windautomat"
  });
});

test("scheduleTask => db => taskListener", async () => {
  const { registerTaskListener } = await import("..");
  const { taskListenerMock } = await import("../__mocks__/mocks.tasks.listener");
  await registerTaskListener(taskListenerMock);
  const { scheduleTask } = await import("../tasks.logic");
  const { getDeployments } = await import("../../deployments/deployments.logic");
  const [deployment] = await getDeployments();

  taskId = await scheduleTask({
    command: "checkForUpdate",
    deploymentId: deployment.id,
    options: {
      command: "checkForUpdate",
      application_id: deployment.application_id
    }
  });

  await new Promise((r) => setTimeout(r, 1000));

  expect(taskListenerMock).toHaveBeenCalled();
});

describe("taskListener", () => {
  test("with no running task & next task calls startTask", async () => {
    const { taskListener } = await import("../tasks.listener");
    const { getTasksMockTaskListener, getTasksMockNoTask, getTasksMockScheduledTask, startTaskMock } =
      await import("../__mocks__/mocks.tasks.logic");
    const taskPayload = JSON.stringify({
      timestamp: "2024-05-29T14:41:44.201Z",
      operation: "INSERT",
      schema: "windautomat",
      table: "tasks",
      data: {
        id: "3b1769bd-1ab3-4e54-9c54-80a8d0973c28",
        status: "scheduled",
        machine_id: "1ed3360d-4ef0-40f4-9ae4-0ccfe7eea7bc"
      }
    });
    await taskListener(taskPayload, { getTasks: getTasksMockTaskListener, startTask: startTaskMock });

    expect(getTasksMockTaskListener).toHaveBeenCalledTimes(2);
    expect(getTasksMockNoTask).toHaveBeenCalled();
    expect(getTasksMockScheduledTask).toHaveBeenCalled();
    expect(startTaskMock).toHaveBeenCalled();
  });
});

afterAll(async () => {
  if (taskId) {
    // TODO
    // deleteTask(taskId)
  }
});

describe("startTask", () => {
  // test("startTask => module.method", async () => {
  //     const {startTask} = await import("../tasks.logic");
  //     const task: Task = {
  //         command: "checkForUpdate",
  //         deploymentId: deployment.id,
  //         options: {
  //           command: "checkForUpdate",
  //           application_id: deployment.application_id
  //     }
  //     startTask()
  // })
});

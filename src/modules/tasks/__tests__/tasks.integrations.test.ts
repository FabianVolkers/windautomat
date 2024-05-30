import { afterAll, beforeAll, describe, expect, test } from "bun:test";

let taskId: string | undefined;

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

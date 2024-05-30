import { afterAll, beforeAll, describe, expect, test } from "bun:test";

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

import { afterAll, beforeAll, expect, test } from "bun:test";
import { setLogger } from "../../../logger";
import { loadInitialConfig, reloadConfig } from "../../../config";
import { registerTaskListener } from "..";
import { taskListenerMock } from "../__mocks__/mocks.tasks.listener";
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

  await registerTaskListener(taskListener);
});

test("scheduleTask => db => taskListener", async () => {
  // const {taskListenerMock} = await import("../__mocks__/mocks.tasks.listener")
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

  expect(taskListener).toHaveBeenCalled();
});

test("taskListener => startTask", async () => {
  const { taskListener } = await import("../tasks.listener");
});

afterAll(async () => {
  if (taskId) {
    // TODO
    // deleteTask(taskId)
  }
});

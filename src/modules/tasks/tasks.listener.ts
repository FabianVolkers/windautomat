import { logger } from "../../logger";
import { getTasks, startTask } from "./tasks.logic";
import type { NotifyPayload } from "./tasks.schema";

export async function taskListener(value: string, services = { getTasks, startTask }) {
  const { getTasks, startTask } = services;
  logger.debug(`Received task payload ${value}`);
  const payload: NotifyPayload = JSON.parse(value);

  const { timestamp, data } = payload;

  logger.debug(`Received notify event at ${timestamp} with status ${data.status}`);

  let runningTaskExists = false;
  if (data.status === "scheduled") {
    const [runningTask] = await getTasks({ machine_id: data.machine_id, status: "running" });
    runningTaskExists = runningTask !== undefined;
  }

  // if not or if task complete
  if (!runningTaskExists && ["success", "scheduled"].includes(data.status)) {
    const [nextTask] = await getTasks({ machine_id: data.machine_id, status: "scheduled" });

    if (nextTask) {
      await startTask({ task: nextTask });
    }
  }

  if (data.status === "failed") {
    logger.warn(`Task ${data.id} failed`);
    // send matrix notification
  }
}

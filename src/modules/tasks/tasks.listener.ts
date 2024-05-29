import { logger } from "../../logger";
import { getNextTaskForMachine, getRunningTaskForMachine, startTask } from "./tasks.logic";
import type { NotifyPayload } from "./tasks.schema";

export async function taskListener(
  value: string,
  services = { getRunningTaskForMachine, getNextTaskForMachine, startTask }
) {
  const { getRunningTaskForMachine, getNextTaskForMachine, startTask } = services;
  logger.debug(`Received task payload ${value}`);
  const payload: NotifyPayload = JSON.parse(value);

  const { timestamp, data } = payload;

  logger.debug(`Received notify event at ${timestamp} with status ${data.status}`);

  let runningTaskExists = false;
  if (data.status === "scheduled") {
    const runningTask = await getRunningTaskForMachine({ machineId: data.machine_id });
    runningTaskExists = runningTask !== undefined;
  }

  // if not or if task complete
  if (!runningTaskExists && ["success", "scheduled"].includes(data.status)) {
    const nextTask = await getNextTaskForMachine({ machineId: data.machine_id });

    if (nextTask) {
      await startTask({ task: nextTask });
    }
  }

  if (data.status === "failed") {
    logger.warn(`Task ${data.id} failed`);
    // send matrix notification
  }
}

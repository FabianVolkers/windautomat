import { sql } from "../../db/sql";
import { logger } from "../../logger";
import { getNextTaskForMachine, getRunningTaskForMachine, startTask } from "./tasks.logic";
import type { NotifyPayload, Task } from "./tasks.schema";

export async function taskListener(value: string) {
  const payload: NotifyPayload = JSON.parse(value);

  const { timestamp, data } = payload;

  logger.debug(`Received notify event at ${timestamp} with status ${data.status}`);

  let runningTaskExists = false;
  if (data.status === "scheduled") {
    const runningTask = getRunningTaskForMachine({ machineId: data.machine_id });
    runningTaskExists = runningTask !== undefined;
  }
  // check if running task exists for machine
  // if not or if task complete
  if (!runningTaskExists && data.status === "success") {
    const nextTask = await getNextTaskForMachine({ machineId: data.machine_id });

    if (nextTask) {
      await startTask({ task: nextTask });
      // start next task
    }
  }

  if (data.status === "failed") {
    logger.warn(`Task ${data.id} failed`);
    // send matrix notification
  }

  //
  console.log(payload);
}

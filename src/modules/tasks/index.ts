import { logger } from "../../logger";
import type { NotifyPayload, Task } from "./tasks.schema";

export async function registerTaskListener() {
  const { sql } = await import("../../db/sql");
  const { startTask } = await import("./tasks.logic");

  await sql.listen("tasks", async (value: string) => {
    const payload: NotifyPayload = JSON.parse(value);

    const { timestamp, data } = payload;

    logger.debug(`Received notify event at ${timestamp} with status ${data.status}`);

    let runningTaskExists = false;
    if (data.status === "scheduled") {
      const [runningTask] = await sql<Task[]>`
        SELECT
          *
        FROM
          windautomat.tasks
        WHERE
          machine_id = ${data.machine_id}
          AND status = 'running';
      `;
      runningTaskExists = runningTask !== undefined;
    }
    // check if running task exists for machine
    // if not or if task complete
    if (!runningTaskExists && data.status === "success") {
      const [nextTask] = await sql<Task[]>`
        SELECT
          *
        FROM
          windautomat.tasks
        WHERE
          machine_id = ${data.machine_id}
          AND status = 'scheduled'
        ORDER BY
          scheduled_at ASC;
      `;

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
  });

  // Schedule logics

  // task scheduled => check for next available task for machine and start
  // task complete => check for next available task for machine/deployment and start
}

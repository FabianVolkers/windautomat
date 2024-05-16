import { logger } from "../../logger";
import { startTask } from "./tasks.logic";
import type { NotifyPayload, Task } from "./tasks.schema";

export async function registerTaskListener() {
  const { sql } = await import("../../db/sql");

  await sql.listen("tasks", async (value: string) => {
    const payload: NotifyPayload = JSON.parse(value);

    logger.debug(`Received notify event ${payload.status}`);

    let runningTaskExists = false;
    if (payload.status === "scheduled") {
      const [runningTask] = await sql<Task[]>`
        SELECT
          *
        FROM
          windautomat.tasks
        WHERE
          machine_id = ${payload.machineId}
          AND status = "running";
      `;
      runningTaskExists = runningTask !== undefined;
    }
    // check if running task exists for machine
    // if not or if task complete
    if (!runningTaskExists && payload.status === "success") {
      const [nextTask] = await sql<Task[]>`
        SELECT
          *
        FROM
          windautomat.tasks
        WHERE
          machine_id = ${payload.machineId}
          AND status = "scheduled"
        ORDER BY
          scheduled_at ASC;
      `;

      if (nextTask) {
        await startTask({ task: nextTask });
        // start next task
      }
    }

    //
    console.log(payload);
  });

  // Schedule logics

  // task scheduled => check for next available task for machine and start
  // task complete => check for next available task for machine/deployment and start
}

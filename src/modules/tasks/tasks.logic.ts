import { sql } from "../../db/sql";
import { createBackup } from "../../integrations/proxmox/backup";
import { logger } from "../../logger";
import { getMachineForDeployment } from "../machines/machines.logic";
import { getActiveTmuxSessionForMachine } from "../tmuxSessions/tmuxSessions.logic";
import type { Task } from "./tasks.schema";

export async function scheduleTask(params: { deploymentId: string }, services = { sql }) {
  const { deploymentId } = params;
  const { sql } = services;
  const taskId = crypto.randomUUID();

  const machine = await getMachineForDeployment(deploymentId);

  const tmuxSession = await getActiveTmuxSessionForMachine({ machineId: machine.id });

  await sql`
    INSERT INTO
      windautomat.tasks
    VALUES
      (
        ${taskId},
        "scheduled",
        ${deploymentId},
        ${tmuxSession.id}
      );
  `;

  const notifyPayload = { taskId, status: "scheduled" };
  await sql.notify("tasks", JSON.stringify(notifyPayload));
}

export async function startTask(params: { task: Task }, services = { sql }) {
  const { task } = params;
  switch (task.type) {
    case "checkForUpdate":
      // checkForUpdate
      break;
    case "performUpdate":
      // performUpdate()
      break;
    case "createBackup":
      // createBackup()
      break;
    case "restoreBackup":
      // restoreBackup()
      break;
    default:
      logger.error("Unknown command");
  }
}

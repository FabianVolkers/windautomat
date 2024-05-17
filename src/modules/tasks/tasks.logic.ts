import { sql } from "../../db/sql";
import { createBackup } from "../../integrations/proxmox/backup";
import { logger } from "../../logger";
import { getMachineForDeployment } from "../machines/machines.logic";
import { getActiveTmuxSessionForMachine } from "../tmuxSessions/tmuxSessions.logic";
import type { Task } from "./tasks.schema";

export async function scheduleTask(params: { command: string; deploymentId: string }, services = { sql }) {
  const { command, deploymentId } = params;
  const { sql } = services;

  const machine = await getMachineForDeployment(deploymentId);

  await sql`
    INSERT INTO
      windautomat.tasks (command, machine_id)
    VALUES
      (
        ${command},
        ${machine.id}
      );
  `;

  // const notifyPayload = { taskId, status: "scheduled" };
  // await sql.notify("tasks", JSON.stringify(notifyPayload));
}

export async function getRunningTaskForMachine(params: { machineId: string }, services = { sql }) {
  const { machineId } = params;
  const { sql } = services;

  const [runningTask] = await sql<Task[]>`
    SELECT
      *
    FROM
      windautomat.tasks
    WHERE
      machine_id = ${machineId}
      AND status = 'running';
  `;

  return runningTask;
}

export async function getNextTaskForMachine(params: { machineId: string }, services = { sql }) {
  // TODO: needs to check whether task_needed is success
  const { machineId } = params;
  const { sql } = services;
  const [nextTask] = await sql<Task[]>`
    SELECT
      *
    FROM
      windautomat.tasks
    WHERE
      machine_id = ${machineId}
      AND status = 'scheduled'
    ORDER BY
      scheduled_at ASC;
  `;

  return nextTask;
}

export async function startTask(params: { task: Task }, services = { sql }) {
  const { task } = params;
  console.log(task);
  switch (task.options.command) {
    case "checkForUpdate":
      // application.CheckForUpdate OR operatingSystem.checkForUpdate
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
      logger.error(`Unknown command ${task.options.command} for task ${task.id}`);
  }
}

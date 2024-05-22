import { sql } from "../../db/sql";
import { createBackup } from "../../integrations/proxmox/backup";
import { logger } from "../../logger";
import type { AbstractServiceParams, ServiceModule } from "../../types/module";
import { enabledApplications } from "../applications";
import { getApplication } from "../applications/applications.logic";
import { getMachineForDeployment } from "../machines/machines.logic";
import { enabledOperatingSystems } from "../operatingSystems";
import { getOperatingSystem } from "../operatingSystems/operatingSystems.logic";
import { getActiveTmuxSessionForMachine } from "../tmuxSessions/tmuxSessions.logic";
import { taskOptionsSchema, type Task, type TaskOptions } from "./tasks.schema";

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

async function getModuleForTask(
  params: { options: TaskOptions },
  services = { getApplication, getOperatingSystem }
) {
  const { getApplication, getOperatingSystem } = services;
  const { options } = params;

  let module: ServiceModule<AbstractServiceParams> | undefined = undefined;

  let moduleSource: typeof enabledApplications | typeof enabledOperatingSystems | undefined = undefined;
  let moduleName: string | undefined = undefined;

  if (options.application_id) {
    const application = await getApplication({ id: options.application_id });

    if (!application) {
      logger.error(`Application ${options.application_id} does not exist`);
      return;
    }

    moduleName = application.name;
    moduleSource = enabledApplications;
  } else if (options.operating_system_id) {
    const operating_system = await getOperatingSystem({ id: options.operating_system_id });
    if (!operating_system) {
      logger.error(`Operating System ${options.operating_system_id} does not exist`);
      return;
    }

    moduleName = operating_system.name;
    moduleSource = enabledOperatingSystems;
  } else {
    logger.error("Cannot find module without application_id or operating_systems_id");
    return;
  }

  module = moduleSource[moduleName];

  if (!module) {
    logger.error(
      `Module ${moduleName} does not exist on ${options.application_id ? "enabledApplications" : "enabledOperatingSystems"}`
    );
  }

  return module;
}

export async function startTask(params: { task: Task }, services = { getApplication, getOperatingSystem }) {
  const { task } = params;
  const { options } = task;
  logger.debug(`Starting task ${task.id}`);

  if (!options) {
    logger.error(`No options found for task ${task.id}`);
    return;
  }

  const module = await getModuleForTask({ options }, services);

  if (!module) {
    logger.error(`Task ${task.id} failed with missing module`);
    // update task status = failed
  }

  switch (options.command) {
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

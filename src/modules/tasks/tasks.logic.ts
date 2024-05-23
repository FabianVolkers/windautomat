import { sql } from "../../db/sql";
import { createBackup } from "../../integrations/proxmox/backup";
import { logger } from "../../logger";
import type { AbstractParams, AbstractServices, ServiceModule } from "../types";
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

  // const machine = await getMachineForDeployment(deploymentId);

  await sql`
    INSERT INTO
      windautomat.tasks (command, machine_id, deployment_id)
    VALUES
      (
        ${command},
        (
          SELECT
            machine_id
          FROM
            windautomat.deployments
          WHERE
            id = ${deploymentId}
        ),
        ${deploymentId}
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

async function getModuleForTask(params: { task: Task }, services = { getApplication, getOperatingSystem }) {
  const { getApplication, getOperatingSystem } = services;
  const { task } = params;

  let module: ServiceModule<AbstractParams, AbstractServices> | undefined = undefined;

  let moduleSource: typeof enabledApplications | typeof enabledOperatingSystems | undefined = undefined;
  let moduleName: string | undefined = undefined;

  if (task.application_id) {
    const application = await getApplication({ id: task.application_id });

    if (!application) {
      logger.error(`Application ${task.application_id} does not exist`);
      return;
    }

    moduleName = application.name;
    moduleSource = enabledApplications;
  } else if (task.operating_system_id) {
    const operating_system = await getOperatingSystem({ id: task.operating_system_id });
    if (!operating_system) {
      logger.error(`Operating System ${task.operating_system_id} does not exist`);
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
      `Module ${moduleName} does not exist on ${task.application_id ? "enabledApplications" : "enabledOperatingSystems"}`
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

  const module = await getModuleForTask({ task }, services);

  if (!module) {
    logger.error(`Task ${task.id} failed with missing module`);
    // update task status = failed
    return;
  }

  const runMethod = module[options.command];

  if (!runMethod) {
    logger.error(`Command ${options.command} does not exist in module ${module}`);
  }

  const moduleParams = await module.loadParams(task.deployment_id);

  runMethod(moduleParams);
}

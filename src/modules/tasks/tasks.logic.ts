import { sql } from "../../db/sql";
import { logger } from "../../logger";
import type { AbstractParams, AbstractServices, ServiceModule, TaskCallbacks } from "../types";
import { enabledApplications } from "../applications";
import { getApplication } from "../applications/applications.logic";
import { enabledOperatingSystems } from "../operatingSystems";
import { getOperatingSystem } from "../operatingSystems/operatingSystems.logic";
import {
  type Task,
  type TaskId,
  type TaskOptions,
  type TaskScheduleDTO,
  type TaskStatus
} from "./tasks.schema";

import { taskCallbacks } from "./tasks.callbacks";
import { sqlAnd, sqlQueryParams } from "../../helpers/db";

export async function getTask(params: TaskId, services = { getTasks }) {
  const { getTasks } = services;
  const [task] = await getTasks(params);

  return task;
}

export async function getTasks(params?: Partial<Task>, services = { sql }) {
  const { sql } = services;

  const queryParams = sqlQueryParams(params);

  const tasks = await sql<Task[]>`
    SELECT
      *
    FROM
      windautomat.tasks ${queryParams.length > 0
      ? sql`
          WHERE
            ${sqlAnd(queryParams)}
        `
      : sql``}
    ORDER BY
      scheduled_at ASC;
  `;
  return tasks as Task[];
}

export async function scheduleTask(params: TaskScheduleDTO, services = { sql }) {
  const { command, deployment_id, machine_id, options } = params;
  const { sql } = services;

  logger.debug(`Scheduling task with params ${JSON.stringify(params)}`);

  if ((!deployment_id && !machine_id) || !command) {
    logger.error("Unable to schedule task without deployment_id or and command");
    return;
  }

  let task;

  if (deployment_id) {
    [task] = await sql<TaskId[]>`
      INSERT INTO
        windautomat.tasks (command, machine_id, options, deployment_id)
      VALUES
        (
          ${command},
          (
            SELECT
              machine_id
            FROM
              windautomat.deployments
            WHERE
              id = ${deployment_id as string}
          ),
          ${options as any},
          ${deployment_id}
        )
      RETURNING
        tasks.id;
    `;
  } else if (machine_id) {
    [task] = await sql<TaskId[]>`
      INSERT INTO
        windautomat.tasks (command, machine_id, options)
      VALUES
        (
          ${command},
          ${machine_id},
          ${options as any}
        )
      RETURNING
        tasks.id;
    `;
  }

  if (!task) return;

  // [task] = await sql<TaskId[]>`
  //   INSERT INTO
  //     windautomat.tasks (
  //       command,
  //       machine_id,
  //       options ${deployment_id
  //     ? sql`
  //         ,
  //         ${sql("deployment_id")}
  //       `
  //     : sql``}
  //     )
  //   VALUES
  //     (
  //       ${command},
  //       ${machine_id
  //     ? machine_id
  //     : sql`
  //         (
  //           SELECT
  //             machine_id
  //           FROM
  //             windautomat.deployments
  //           WHERE
  //             id = ${deployment_id as string}
  //         )
  //       `},
  //       ${options as any} ${deployment_id
  //     ? sql`
  //         ,
  //         ${deployment_id}
  //       `
  //     : sql``}
  //     )
  //   RETURNING
  //     tasks.id;
  // `;

  logger.debug(`Scheduled task ${task.id}`);

  return task.id;
}

export async function updateTaskStatus(params: { taskId: string; status: TaskStatus }, services = { sql }) {
  const { sql } = services;
  const { taskId, status } = params;

  logger.debug(`Updating task ${taskId}: status = ${status}`);

  await sql`
    UPDATE windautomat.tasks
    SET
      status = ${status}
    WHERE
      id = ${taskId}
  `;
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

  let module: ServiceModule<AbstractParams, AbstractServices> | undefined = undefined;

  let moduleSource: typeof enabledApplications | typeof enabledOperatingSystems | undefined = undefined;
  let moduleName: string | undefined = undefined;

  if (options.application_id) {
    const application = await getApplication({ id: options.application_id });

    if (!application) {
      logger.error(`Application ${options.application_id} does not exist`);
      return;
    }

    moduleName = application.module_name;
    moduleSource = enabledApplications;
  } else if (options.operating_system_id) {
    const operating_system = await getOperatingSystem({ id: options.operating_system_id });
    if (!operating_system) {
      logger.error(`Operating System ${options.operating_system_id} does not exist`);
      return;
    }

    moduleName = operating_system.module_name;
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

export async function startTask(
  params: { task: Task },
  services = { getApplication, getOperatingSystem, sql }
) {
  const { task } = params;
  const { options } = task;
  const { getApplication, getOperatingSystem, sql } = services;

  if (!options) {
    logger.error(`No options found for task ${task.id}`);
    await updateTaskStatus({ taskId: task.id, status: "failed" }, { sql });
    return;
  }

  const module = await getModuleForTask({ options }, { getApplication, getOperatingSystem });

  if (!module) {
    logger.error(`Task ${task.id} failed with missing module`);
    // update task status = failed
    await updateTaskStatus({ taskId: task.id, status: "failed" }, { sql });
    return;
  }

  const taskMethod = module[options.command];

  if (!taskMethod) {
    logger.error(`Command ${options.command} does not exist in module ${module}`);
  }

  const moduleParams = await module.loadParams(task.deployment_id);

  logger.debug(`Starting task ${task.id}`);
  await updateTaskStatus({ taskId: task.id, status: "running" }, { sql });

  const taskCallback = taskCallbacks[options.command];

  try {
    await taskMethod(task.id, moduleParams, taskCallback);
  } catch (err) {
    logger.error("Error starting task method", err);
    await updateTaskStatus({ taskId: task.id, status: "failed" }, { sql });
  }
}

import { sql } from "../../db/sql";
import { logger } from "../../logger";
import type { AbstractParams, AbstractServices, ServiceModule, TaskCallbacks } from "../types";
import { enabledApplications } from "../applications";
import { getApplications } from "../applications/applications.logic";
import { enabledOperatingSystems } from "../operatingSystems";
import { getOperatingSystems } from "../operatingSystems/operatingSystems.logic";
import {
  type Task,
  type TaskId,
  type TaskOptions,
  type TaskScheduleDTO,
  type TaskStatus,
  type TaskUpdateDTO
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
  const { command, deployment_id, machine_id, options, needs_task } = params;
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
        windautomat.tasks (
          command,
          machine_id,
          options,
          deployment_id${needs_task
        ? sql`
            ,
            needs_task
          `
        : sql``}
        )
      VALUES
        (
          ${command},
          (
            SELECT
              machine_id
            FROM
              windautomat.deployments
            WHERE
              id = ${deployment_id}
          ),
          ${options as any},
          ${deployment_id} ${needs_task
        ? sql`
            ,
            ${needs_task}
          `
        : sql``}
        )
      RETURNING
        tasks.id;

      ;
    `;
  } else if (machine_id) {
    [task] = await sql<TaskId[]>`
      INSERT INTO
        windautomat.tasks (
          command,
          machine_id,
          options${needs_task
        ? sql`
            ,
            needs_task
          `
        : sql``}
        )
      VALUES
        (
          ${command},
          ${machine_id},
          ${options as any} ${needs_task
        ? sql`
            ,
            ${needs_task}
          `
        : sql``}
        )
      RETURNING
        tasks.id;

      ;
    `;
  }

  if (!task) return;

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

export async function updateTask(params: TaskUpdateDTO, services = { sql }) {
  const { sql } = services;

  const taskDTO = params;

  logger.debug(`Updating task ${taskDTO.id}: ${Object.entries(taskDTO).map(([k, v]) => `${k} = ${v}`, "")}`);

  const [task] = await sql<Task[]>`
    UPDATE windautomat.tasks
    SET
      ${sql(taskDTO)}
    WHERE
      id = ${taskDTO.id}
    RETURNING
      *;
  `;

  return task;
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
  services = { getApplications, getOperatingSystems }
) {
  const { getApplications, getOperatingSystems } = services;
  const { options } = params;

  let module: ServiceModule<AbstractParams, AbstractServices> | undefined = undefined;

  let moduleSource: typeof enabledApplications | typeof enabledOperatingSystems | undefined = undefined;
  let moduleName: string | undefined = undefined;

  if (options.application_id) {
    const [application] = await getApplications({ id: options.application_id });

    if (!application) {
      logger.error(`Application ${options.application_id} does not exist`);
      return;
    }

    moduleName = application.module_name;
    moduleSource = enabledApplications;
  } else if (options.operating_system_id) {
    const [operating_system] = await getOperatingSystems({ id: options.operating_system_id });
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
  services = { getApplications, getOperatingSystems, sql }
) {
  const { task } = params;
  const { options } = task;
  const { getApplications, getOperatingSystems, sql } = services;

  if (!options) {
    logger.error(`No options found for task ${task.id}`);
    await updateTask({ id: task.id, status: "failed" }, { sql });
    return;
  }

  const module = await getModuleForTask({ options }, { getApplications, getOperatingSystems });

  if (!module) {
    logger.error(`Task ${task.id} failed with missing module`);
    // update task status = failed
    await updateTask({ id: task.id, status: "failed" }, { sql });
    return;
  }

  const taskMethod = module[options.command];

  if (!taskMethod) {
    logger.error(`Command ${options.command} does not exist in module ${module}`);
  }

  const moduleParams = await module.loadParams(task);

  if (!moduleParams) {
    logger.error(`Failed to load params for module ${module} with task ${task}`);
    await updateTask({ id: task.id, status: "failed" }, { sql });
    return;
  }

  logger.debug(`Starting task ${task.id}`);
  await updateTask({ id: task.id, status: "running" }, { sql });

  const taskCallback = taskCallbacks[options.command];

  try {
    await taskMethod(task.id, moduleParams, taskCallback);
  } catch (err) {
    logger.error(err, "Error starting task method");
    await updateTask({ id: task.id, status: "failed" }, { sql });
  }
}

export const taskModule = {
  scheduleTask,
  getTasks
};

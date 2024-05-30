import type { IServerParams } from "../../rpc";
import * as logic from "./tasks.logic";
import type { Task, TaskScheduleDTO } from "./tasks.schema";

export async function scheduleTask(params: TaskScheduleDTO, serverParams: IServerParams) {
  const { sql } = serverParams.services;

  const taskId = await logic.scheduleTask(params, { sql });

  return taskId;
}

export async function getTasks(params: Partial<Task>, serverParams: IServerParams) {
  const { sql } = serverParams.services;

  const tasks = await logic.getTasks(params, { sql });

  return tasks;
}

export const taskMethods = {
  scheduleTask,
  getTasks
};

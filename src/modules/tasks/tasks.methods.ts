import type { IServerParams } from "../../rpc";
import type { Task, TaskScheduleDTO } from "./tasks.schema";

export async function scheduleTask(params: TaskScheduleDTO, serverParams: IServerParams) {
  const { scheduleTask } = serverParams.modules;

  const taskId = await scheduleTask(params);

  return taskId;
}

export async function getTasks(params: Partial<Task>, serverParams: IServerParams) {
  const { getTasks } = serverParams.modules;

  const tasks = await getTasks(params);

  return tasks;
}

export const taskMethods = {
  scheduleTask,
  getTasks
};

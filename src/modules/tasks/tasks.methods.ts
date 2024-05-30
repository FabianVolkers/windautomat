import type { IServerParams } from "../../rpc";
import * as logic from "./tasks.logic";
import type { TaskScheduleDTO } from "./tasks.schema";

export async function scheduleTask(params: TaskScheduleDTO, serverParams: IServerParams) {
  const { sql } = serverParams.services;

  const taskId = await logic.scheduleTask(params, { sql });

  return taskId;
}

export const taskMethods = {
  scheduleTask
};

import { mock } from "bun:test";
import type { Task, TaskOptions } from "../tasks.schema";
import type postgres from "postgres";

export const scheduleTaskMock = mock(
  async () =>
    (
      params: {
        command: string;
        deploymentId?: string;
        machineId?: string;
        options?: TaskOptions;
      },
      services?: {
        sql: postgres.Sql<{}>;
      }
    ) => {
      return crypto.randomUUID();
    }
);

export const getTasksMockTaskListener = mock(async (params?: Partial<Task>) => {
  if (!params) throw new Error("Nees params");
  if (params.status === "running") return await getTasksMockNoTask(params);

  return await getTasksMockScheduledTask(params);
});

export const getTasksMockNoTask = mock(async (params?: Partial<Task>) => []);

export const getTasksMockScheduledTask = mock(async (params: Partial<Task>) => {
  const task: Task = {
    id: crypto.randomUUID(),
    command: "checkForUpdate",
    needs_task: crypto.randomUUID(),
    machine_id: params.machine_id ? params.machine_id : crypto.randomUUID(),
    deployment_id: params.deployment_id ? params.deployment_id : crypto.randomUUID(),
    options: {
      command: "checkForUpdate"
    },
    status: "scheduled",
    scheduled_at: new Date()
  };

  return [task];
});

export const startTaskMock = mock(async (params: { task: Task }, services: any) => {
  return;
});

// export const getSuperTaskMock = (returns: any) => {
//   return mock(async (params: Partial<Task>) => {
//     return returns
//   })
// }

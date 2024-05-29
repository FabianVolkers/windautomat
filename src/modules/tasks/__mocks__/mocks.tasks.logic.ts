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

export const getTasksMockNoTask = mock(async (params: Partial<Task>) => undefined);

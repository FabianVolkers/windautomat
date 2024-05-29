import { mock } from "bun:test";
import type { TaskOptions } from "../tasks.schema";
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

export const getRunningTaskForMachineMockNoTask = mock(async () => undefined);

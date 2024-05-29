import { beforeAll, expect, test } from "bun:test";
import { setLogger } from "../../logger";
import { config, loadInitialConfig, reloadConfig } from "../../config";
import type { CronJobParams } from "cron";
import type { ValidConfig } from "../../config/config.schema";
import { getDeployments } from "../../modules/deployments/__mocks__/mocks.deployments.logic";
import { scheduleTaskMock } from "../../modules/tasks/__mocks__/mocks.tasks.logic";

let registerCronJobs: (params: {
  jobs?:
    | {
        [index: string]: (services?: any) => CronJobParams;
      }
    | undefined;
  services?: any;
}) => Promise<void>;

let cronJobs: { [index: string]: (services?: any) => CronJobParams };

beforeAll(async () => {
  setLogger("test");
  await loadInitialConfig();
  await reloadConfig();

  registerCronJobs = (await import("../index")).registerCronJobs;
  cronJobs = (await import("../jobs")).cronJobs;
});

test("cron => scheduleTask", async () => {
  (config as ValidConfig).CRON_TIME_CHECK_FOR_UPDATE = "* * * * * *";
  await registerCronJobs({
    jobs: { checkForApplicationUpdateJob: cronJobs.checkForApplicationUpdateJob },
    services: { scheduleTaskMock, getDeployments }
  });

  await new Promise((r) => setTimeout(r, 1000));

  expect(scheduleTaskMock).toHaveBeenCalledTimes(1);
});

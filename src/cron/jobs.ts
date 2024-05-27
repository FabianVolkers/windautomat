import type { CronJobParams } from "cron";
import { getDeployments } from "../modules/deployments/deployments.logic";
import { scheduleTask } from "../modules/tasks/tasks.logic";
import { config } from "../config";
import type { ValidConfig } from "../config/config.schema";

const testJob: CronJobParams = {
  cronTime: "*/10 * * * * *",
  onTick: () => console.log("This is the test cron job")
};

const checkForUpdateJob: CronJobParams = {
  cronTime: (config as ValidConfig).CRON_TIME_CHECK_FOR_UPDATE,
  onTick: async () => {
    // schedule check for update
    const deployments = await getDeployments();
    deployments.forEach((deployment) => {
      scheduleTask({
        command: "checkForUpdate",
        deploymentId: deployment.id,
        options: {
          command: "checkForUpdate",
          application_id: deployment.application_id
        }
      });
    });
  }
};

export const cronJobs: { [index: string]: CronJobParams } = {
  testJob,
  checkForUpdateJob
};

import type { CronJobParams } from "cron";
import { getDeployments } from "../modules/deployments/deployments.logic";
import { scheduleTask } from "../modules/tasks/tasks.logic";

const checkForUpdateJob: CronJobParams = {
  cronTime: "0 0 3 * * *",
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

export const cronJobs: CronJobParams[] = [checkForUpdateJob];

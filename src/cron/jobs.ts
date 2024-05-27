import type { CronJobParams } from "cron";
import { getDeployments, getDeploymentsUpdateAvailable } from "../modules/deployments/deployments.logic";
import { scheduleTask } from "../modules/tasks/tasks.logic";
import { config } from "../config";
import type { ValidConfig } from "../config/config.schema";
import type { TaskOptions } from "../modules/tasks/tasks.schema";
import { getMachineForDeployment } from "../modules/machines/machines.logic";
import { logger } from "../logger";

const checkForUpdateJob: CronJobParams = {
  cronTime: (config as ValidConfig).CRON_TIME_CHECK_FOR_UPDATE,
  onTick: async () => {
    logger.info("Starting CRON job checkForUpdateJob");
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

const performUpdateJob: CronJobParams = {
  cronTime: (config as ValidConfig).CRON_TIME_PERFORM_UPDATE,
  onTick: async () => {
    logger.info("Starting CRON job performUpdateJob");
    const updatableDeployments = await getDeploymentsUpdateAvailable();

    updatableDeployments.forEach(async (deployment) => {
      const options: TaskOptions = {
        command: "performUpdate"
      };
      if (deployment.application_update_available) {
        options.application_id = deployment.application_id;
      }

      if (deployment.operating_system_update_available) {
        const machine = await getMachineForDeployment(deployment.id);
        options.operating_system_id = machine.id;
      }

      scheduleTask({
        command: "performUpdate",
        deploymentId: deployment.id,
        options
      });
    });
  }
};
export const cronJobs: { [index: string]: CronJobParams } = {
  checkForUpdateJob,
  performUpdateJob
};

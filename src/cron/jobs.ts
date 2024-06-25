import type { CronJobParams } from "cron";
import { getDeployments } from "../modules/deployments/deployments.logic";
import { scheduleTask } from "../modules/tasks/tasks.logic";
import { config } from "../config";
import type { ValidConfig } from "../config/config.schema";
import type { TaskCommand, TaskOptions } from "../modules/tasks/tasks.schema";
import { getMachines } from "../modules/machines/machines.logic";
import { logger } from "../logger";

const checkForApplicationUpdateJob = (services = { getDeployments, scheduleTask }) => {
  const { getDeployments, scheduleTask } = services;
  return {
    cronTime: (config as ValidConfig).CRON_TIME_CHECK_FOR_UPDATE,
    onTick: async () => {
      logger.info("Starting CRON job checkForApplicationUpdateJob");
      const deployments = await getDeployments();
      deployments.forEach((deployment) => {
        scheduleTask({
          command: "checkForUpdate",
          deployment_id: deployment.id,
          options: {
            command: "checkForUpdate",
            application_id: deployment.application_id
          }
        });
      });
    }
  };
};

const checkForOperatingSystemUpdateJob = (services = { getMachines, scheduleTask }) => {
  const { getMachines, scheduleTask } = services;
  return {
    cronTime: (config as ValidConfig).CRON_TIME_CHECK_FOR_UPDATE,
    onTick: async () => {
      logger.info("Starting CRON job checkForOperatingSystemUpdateJob");
      const machines = await getMachines();
      machines.forEach((machine) => {
        scheduleTask({
          command: "checkForUpdate",
          machine_id: machine.id,
          options: {
            command: "checkForUpdate",
            operating_system_id: machine.operating_system_id
          }
        });
      });
    }
  };
};

const performApplicationUpdateJob = (services = { getDeployments, scheduleTask }) => {
  const { getDeployments, scheduleTask } = services;
  return {
    cronTime: (config as ValidConfig).CRON_TIME_PERFORM_UPDATE,
    onTick: async () => {
      logger.info("Starting CRON job performApplicationUpdateJob");
      const updatableDeployments = await getDeployments({ application_update_available: true });

      updatableDeployments.forEach(async (deployment) => {
        const options: TaskOptions = {
          command: "performUpdate"
        };
        if (deployment.application_update_available) {
          options.application_id = deployment.application_id;
        }

        scheduleTask({
          command: "performUpdate",
          deployment_id: deployment.id,
          options
        });
      });
    }
  };
};

const performOsUpdateJob = (services = { getMachines, scheduleTask }) => {
  const { getMachines, scheduleTask } = services;
  return {
    cronTime: (config as ValidConfig).CRON_TIME_PERFORM_UPDATE,
    onTick: async () => {
      logger.info("Starting CRON job performOsUpdateJob");
      const updatableMachines = await getMachines({ operating_system_update_available: true });

      updatableMachines.forEach(async (machine) => {
        const commands: TaskCommand[] = ["createBackup", "performUpdate"];
        let needsTask;
        for (const command of commands) {
          const options: TaskOptions = {
            command,
            operating_system_id: machine.operating_system_id
          };
          needsTask = await scheduleTask({
            command,
            machine_id: machine.id,
            options,
            needs_task: needsTask
          });
        }
      });
    }
  };
};

export const cronJobs: { [index: string]: (services?: any) => CronJobParams } = {
  checkForApplicationUpdateJob,
  checkForOperatingSystemUpdateJob,
  performApplicationUpdateJob,
  performOsUpdateJob
};

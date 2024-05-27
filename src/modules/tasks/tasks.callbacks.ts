import { logger } from "../../logger";
import { updateDeployment } from "../deployments/deployments.logic";
import { updateMachine } from "../machines/machines.logic";
import type { TaskCallbacks } from "../types";
import { getTask, updateTaskStatus } from "./tasks.logic";
import type { TaskCommand } from "./tasks.schema";

async function globalOnSuccess(taskId: string) {
  logger.info(`Successfully completed task ${taskId}.`);
  await updateTaskStatus({ taskId, status: "success" });
}

async function globalOnError(taskId: string) {
  logger.error(`Task ${taskId} failed.`);
  await updateTaskStatus({ taskId, status: "failed" });
}

export const taskCallbacks: { [index in TaskCommand]: TaskCallbacks } = {
  checkForUpdate: {
    onSuccess: async (
      taskId: string,
      applicationUpdateAvailable?: boolean,
      operatingSystemUpdateAvailable?: boolean
    ) => {
      const task = await getTask({ id: taskId });
      if (applicationUpdateAvailable) {
        await updateDeployment({
          id: task.deployment_id,
          application_update_available: true
        });

        if (operatingSystemUpdateAvailable) {
          await updateMachine({
            id: task.machine_id,
            operating_system_update_available: true
          });
        }
      }
      globalOnSuccess(taskId);
    },
    onError: async (taskId: string) => {
      globalOnError(taskId);
    }
  },
  performUpdate: {
    onSuccess: async (taskId: string) => {
      throw new Error("performUpdate.onSuccess is not implemented");
    },
    onError: async (taskId: string) => {
      throw new Error("performUpdate.onError is not implemented");
    }
  },
  createBackup: {
    onSuccess: async (taskId: string) => {
      throw new Error("createBackup.onSuccess is not implemented");
    },
    onError: async (taskId: string) => {
      throw new Error("createBackup.onError is not implemented");
    }
  },
  restoreBackup: {
    onSuccess: async (taskId: string) => {
      throw new Error("restoreBackup.onSuccess is not implemented");
    },
    onError: async (taskId: string) => {
      throw new Error("restoreBackup.onError is not implemented");
    }
  }
};

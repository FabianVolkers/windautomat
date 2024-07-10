import { $ } from "bun";
import { logger } from "../../logger";
import { updateDeployment } from "../deployments/deployments.logic";
import { updateMachine } from "../machines/machines.logic";
import { getTmuxSessionLog } from "../tmuxSessions/tmuxSessions.logic";
import type { TaskCallbacks } from "../types";
import { getTask, updateTask } from "./tasks.logic";
import type { TaskCommand } from "./tasks.schema";
import { config } from "../../config";
import type { ValidConfig } from "../../config/config.schema";
import { sendMessage } from "../../integrations/matrix/message";
import { cronJobs } from "../../cron/jobs";
import { cronjobs } from "../../cron";

async function globalOnSuccess(taskId: string, sendMessageToMatrix = true) {
  logger.info(`Successfully completed task ${taskId}.`);
  const task = await updateTask({ id: taskId, status: "success" });
  if (sendMessageToMatrix) {
    await sendMessage("taskCompleted", { task });
  }
}

async function globalOnError(taskId: string, errorMsg: string, errorObj?: any) {
  logger.error(`Task ${taskId} failed.`);
  logger.error(errorObj, errorMsg);
  let task = await getTask({ id: taskId });

  if (task && task.options.tmux_session_id) {
    const logTail =
      await $`tail ${(config as ValidConfig).TMUX_SESSIONS_LOG_DIR}/${task.options.tmux_session_id}`.text();
    logger.warn(logTail);
  }
  task = await updateTask({ id: taskId, status: "failed" });
  await sendMessage("taskFailed", { task, errorMsg });
}

async function checkForUpdateOnSuccess(
  taskId: string,
  params: { applicationUpdateAvailable?: boolean; operatingSystemUpdateAvailable?: boolean }
) {
  let sentMessage = false;
  const task = await getTask({ id: taskId });
  if (Object.hasOwn(params, "applicationUpdateAvailable") && task.deployment_id) {
    await updateDeployment({
      id: task.deployment_id,
      application_update_available: params.applicationUpdateAvailable,
      last_update_check: new Date().toISOString()
    });

    if (params.applicationUpdateAvailable) {
      const [nextUpdateJob] = cronjobs.performApplicationUpdate.nextDates(1);
      await sendMessage("updateScheduled", { task, scheduleTime: nextUpdateJob });
      sentMessage = true;
    }
  }

  if (Object.hasOwn(params, "operatingSystemUpdateAvailable")) {
    await updateMachine({
      id: task.machine_id,
      operating_system_update_available: params.operatingSystemUpdateAvailable,
      last_update_check: new Date().toISOString()
    });

    if (params.operatingSystemUpdateAvailable) {
      const [nextUpdateJob] = cronjobs.performOsUpdateJob.nextDates(1);
      await sendMessage("updateScheduled", { task, scheduleTime: nextUpdateJob });
      sentMessage;
    }
  }
  globalOnSuccess(taskId, !sentMessage);
}

async function performUpdateOnSuccess(taskId: string) {
  const task = await getTask({ id: taskId });
  if (task.options.application_id && task.deployment_id) {
    await updateDeployment({
      id: task.deployment_id,
      application_update_available: false,
      last_update: Date.now().toString()
    });
  }

  if (task.options.operating_system_id) {
    await updateMachine({
      id: task.machine_id,
      operating_system_update_available: false,
      last_update: Date.now().toString()
    });
  }
  await sendMessage("updateSuccess", { task });
  globalOnSuccess(taskId, false);
}

export const taskCallbacks: { [index in TaskCommand]: TaskCallbacks } = {
  checkForUpdate: {
    onSuccess: checkForUpdateOnSuccess,
    onError: globalOnError
  },
  performUpdate: {
    onSuccess: performUpdateOnSuccess,
    onError: async (taskId: string, errorMsg: string, errorObj?: any) => {
      await globalOnError(taskId, errorMsg, errorObj);
      // throw new Error("performUpdate.onError is not implemented");
    }
  },
  createBackup: {
    onSuccess: async (taskId: string) => {
      await globalOnSuccess(taskId);
      // throw new Error("createBackup.onSuccess is not implemented");
    },
    onError: async (taskId: string, errorMsg: string, errorObj?: any) => {
      await globalOnError(taskId, errorMsg, errorObj);
      // throw new Error("createBackup.onError is not implemented");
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

export type CheckForUpdateCallbacks = {
  onError: typeof globalOnError;
  onSuccess: typeof checkForUpdateOnSuccess;
};

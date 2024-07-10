import { logger } from "../../../logger";
import { writeUpdatesAvailableGauge } from "../../../metrics";
import { getHypervisor } from "../../hypervisors/hypervisors.logic";
import { getMachine } from "../../machines/machines.logic";
import type { CheckForUpdateCallbacks } from "../../tasks/tasks.callbacks";
import type { Task } from "../../tasks/tasks.schema";
import type { ServiceModule, TaskCallbacks } from "../../types";
import { parseSimulateUpgrade } from "./debian.helpers";
import type { DebianParams } from "./debian.params";
import { debianServices, type DebianServices } from "./debian.services";
import * as pveBackup from "../../../integrations/proxmox/backup";
import { getTaskStatus } from "../../../integrations/proxmox/helpers";
import { getTmuxSessionLog } from "../../tmuxSessions/tmuxSessions.logic";
import { getTask, updateTask } from "../../tasks/tasks.logic";

// const tmuxSession = "62638922-5d2f-42af-989b-d21c86fe93f3";

export const loadParams: ServiceModule<DebianParams, DebianServices>["loadParams"] = async (task: Task) => {
  const machine = await getMachine({ id: task.machine_id });

  logger.debug(`Loaded Debian module params ${machine}`);
  return { machine };
};

// export const preFlightChecks: ServiceModule<DebianParams, DebianServices>["preFlightChecks"] = async () => {
//   return true
// }

export const checkForUpdate: ServiceModule<DebianParams, DebianServices>["checkForUpdate"] = async (
  taskId: string,
  params: DebianParams,
  callbacks: CheckForUpdateCallbacks,
  services = debianServices
) => {
  const { sendSshCommand, sendTmuxCommand } = services;
  const { machine } = params;

  logger.debug(`Updating repositories on machine ${machine.id}`);

  sendTmuxCommand(machine, `sudo apt-get update`, async (exitCode: number) => {
    if (exitCode !== 0) {
      callbacks.onError(taskId, `apt-get update failed with exitcode ${exitCode}`);
      return;
    } else {
      logger.debug(`Successfully upgraded repositories on machine ${machine.id}`);
      logger.debug(`Listing upgradable packages on machine ${machine.id}`);
      // const res = await sendSshCommand(machine, "apt list --upgradable");
      const res = await sendSshCommand(machine, `sudo apt-get --simulate upgrade`);
      const { stdout, stderr } = res ? res : { stdout: undefined, stderr: undefined };

      if (res && res.exitCode > 0) {
        callbacks.onError(taskId, (stderr as Buffer).toString());
        return;
      }

      if (stdout) {
        const packages = parseSimulateUpgrade(stdout);

        if (!packages) {
          logger.error("Unable to parse upgradable packages");
          callbacks.onError(taskId, "Unable to parse upgradable packages");
          return;
        }

        logger.debug(`Found ${packages.length} upgradable packages on machine ${machine.id}`);

        writeUpdatesAvailableGauge({ machine }, packages.length);

        callbacks.onSuccess(taskId, { operatingSystemUpdateAvailable: packages.length > 0 });
      }
    }
  }).then(async (session) => {
    const task = await getTask({ id: taskId });
    if (session) {
      task.options.tmux_session_id = session?.id;
    } else {
      callbacks.onError(taskId, "No tmux session available");
      return;
    }

    const taskDTO = { id: task.id, options: task.options };

    await updateTask(taskDTO);
  });

  return taskId;
};

export async function updateRepositories(params: DebianParams, services = debianServices) {
  // Update apt repositories
  const { sendTmuxCommand, sendSshCommand } = services;
  const { machine } = params;

  const taskId = crypto.randomUUID();
  sendTmuxCommand(machine, `sudo apt-get update`, (exitCode: number) => {
    console.log("Task get updates complete", taskId, exitCode);
  });

  // Get list of upgradable packages
  // const upgradable = await sendSshCommand(machine, "apt list --upgradable")
  return taskId;
}

export const performUpdate: ServiceModule<DebianParams, DebianServices>["performUpdate"] = async (
  taskId: string,
  params: DebianParams,
  callbacks: TaskCallbacks,
  services = debianServices
) => {
  const { sendTmuxCommand } = services;
  const { machine } = params;

  await sendTmuxCommand(
    machine,
    `sudo apt-get upgrade -y`,
    async (exitCode: number) => {
      if (exitCode === 0) {
        logger.info(`Successfully upgraded packages on machine ${machine.id}`);
        callbacks.onSuccess(taskId);
      } else {
        logger.warn(`Error upgrading packages on machine ${machine.id}`);
        callbacks.onError(taskId, `Command exited with exit code ${exitCode}`);
      }
    },
    taskId
  );

  return taskId;
};

export const createBackup: ServiceModule<DebianParams, DebianServices>["createBackup"] = async (
  taskId: string,
  params: DebianParams,
  callbacks: TaskCallbacks,
  services = debianServices
) => {
  const { machine } = params;

  if (machine.vm_id && machine.hypervisor_id) {
    // proxmox backup
    const pve = await getHypervisor({ id: machine.hypervisor_id });

    const [backupUUID, taskUpId] = await pveBackup.createBackup(machine.vm_id, pve);

    if (!backupUUID && !taskUpId) {
      callbacks.onError(taskId, "Unable to create backup");
      return taskId;
    }

    // wait for pve task to finish
    const timer = setInterval(async () => {
      const res = await getTaskStatus(taskUpId, pve);
      if (res.status === "stopped") {
        clearInterval(timer);
        logger.info(`PVE task ${taskUpId} completed with exitstatus ${res.exitstatus}`);
        if (res.exitstatus === "OK") {
          callbacks.onSuccess(taskId, { backupUUID });
        } else {
          callbacks.onError(taskId, `PVE task ${taskUpId} failed with exitstatus ${res.exitstatus}`);
        }
      }
    }, 5000);
  } else {
    throw new Error("debian.createBackup is not implemented for baremetal machines");
  }

  return taskId;
};

export const restoreBackup: ServiceModule<DebianParams, DebianServices>["restoreBackup"] = async (
  taskId: string,
  params: DebianParams,
  callbacks: TaskCallbacks,
  services = debianServices
) => {
  throw new Error("debian.restoreBackup is not implemented");
  return taskId;
};

import { logger } from "../../../logger";
import { getMachineForDeployment } from "../../machines/machines.logic";
import { updateTaskStatus } from "../../tasks/tasks.logic";
import type { ServiceModule } from "../../types";
import type { DebianParams } from "./debian.params";
import { debianServices, type DebianServices } from "./debian.services";

const tmuxSession = "62638922-5d2f-42af-989b-d21c86fe93f3";

export const loadParams: ServiceModule<DebianParams, DebianServices>["loadParams"] = async (id: string) => {
  const machine = await getMachineForDeployment(id);

  return { machine };
};

export const checkForUpdate: ServiceModule<DebianParams, DebianServices>["checkForUpdate"] = async (
  taskId: string,
  params: DebianParams,
  services = debianServices
) => {
  const { sendSshCommand } = services;
  const { machine } = params;
  const res = await sendSshCommand(machine, "apt list --upgradable");
  const { stdout, stderr } = res ? res : { stdout: undefined, stderr: undefined };

  if (stderr) logger.warn(stderr.toString());

  if (stdout) {
    const packagesText = stdout.toString().replace("Listing...\n", "");
    const packages = packagesText.split("\n");
    const packObjs = packages
      .filter((value) => value !== "")
      .map((value) => {
        const parts = value.split(" ");
        const [name, repo] = parts[0].split("/");
        const versionInstalled = parts[parts.length - 1].replace("]", "");
        return {
          name: name,
          repo: repo,
          versionAvailable: parts[1],
          versionInstalled,
          arch: parts[2]
        };
      });

    const nUpdates = packages.length;
    logger.debug(`Found ${nUpdates} packages to be upgraded on machine ${machine.id}`);

    const updatesAvailable = nUpdates > 0;
    // return {
    //   updatesAvailable,
    //   nUpdates,
    //   packObjs
    // };
  }
  return taskId;
};

export async function updateRepositories(params: DebianParams, services = debianServices) {
  // Update apt repositories
  const { sendTmuxCommand, sendSshCommand } = services;
  const { machine } = params;

  const taskId = crypto.randomUUID();
  sendTmuxCommand(machine, `sudo apt-get update`, tmuxSession, (exitCode: number) => {
    console.log("Task get updates complete", taskId, exitCode);
  });

  // wait for command to finish
  //   waitForTmuxSession(machine, waitForSignal, exitCodeFile, (exitCode: number) => {
  //   });
  // this will likely need to be implemented by writing a file once the update command has succeeded
  // something like readDetachedSessionSuccess(machine, $filename)

  // Get list of upgradable packages
  // const upgradable = await sendSshCommand(machine, "apt list --upgradable")
  return taskId;
}

export const performUpdate: ServiceModule<DebianParams, DebianServices>["performUpdate"] = async (
  taskId: string,
  params: DebianParams,
  services = debianServices
) => {
  const { sendTmuxCommand, sendSshCommand } = services;
  const { machine } = params;

  sendTmuxCommand(machine, `sudo apt-get upgrade -y`, tmuxSession, async (exitCode: number) => {
    if (exitCode === 0) {
      logger.info(`Successfully completed task ${taskId}`);
      await updateTaskStatus({ taskId: taskId, status: "success" });
    } else {
      logger.error(`Task ${taskId} failed. Command exited with exit code ${exitCode}`);
      await updateTaskStatus({ taskId: taskId, status: "failed" });
    }
    console.log("Task upgrade complete", taskId, exitCode);
  });

  return taskId;
};

export const createBackup: ServiceModule<DebianParams, DebianServices>["createBackup"] = async (
  taskId: string,
  params: DebianParams,
  services = debianServices
) => {
  throw new Error("debian.createBackup is not implemented");
  return taskId;
};

export const restoreBackup: ServiceModule<DebianParams, DebianServices>["restoreBackup"] = async (
  taskId: string,
  params: DebianParams,
  services = debianServices
) => {
  throw new Error("debian.restoreBackup is not implemented");
  return taskId;
};

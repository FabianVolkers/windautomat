import type { Machine } from "../../machines/machines.schema";
import { sendSshCommand, sendTmuxCommand, waitForTmuxSession } from "../../../helpers/ssh";
import { logger } from "../../../logger";

export async function checkForUpdate(machine: Machine, services = { sendSshCommand }) {
  const { sendSshCommand } = services;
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

    const updatesAvailable = Number(nUpdates) > 0;

    return {
      updatesAvailable,
      nUpdates,
      packObjs
    };
  }
}

export async function updateRepositories(machine: Machine, services = { sendTmuxCommand, sendSshCommand }) {
  const tmuxSession = "62638922-5d2f-42af-989b-d21c86fe93f3";
  // Update apt repositories
  const { sendTmuxCommand, sendSshCommand } = services;

  const waitForSignal = "apt-update";
  const exitCodeFile = `/tmp/${waitForSignal}`;
  const taskId = crypto.randomUUID();
  sendTmuxCommand(machine, [`sudo apt-get update && echo 0 > ${exitCodeFile} || echo 1 > ${exitCodeFile}; tmux wait -S ${waitForSignal}`], tmuxSession);

  // wait for command to finish
  waitForTmuxSession(machine, waitForSignal, exitCodeFile, (exitCode: number) => {
    console.log("Task get updates complete", taskId, exitCode);
  });
  // this will likely need to be implemented by writing a file once the update command has succeeded
  // something like readDetachedSessionSuccess(machine, $filename)

  // Get list of upgradable packages
  // const upgradable = await sendSshCommand(machine, "apt list --upgradable")
  return taskId;
}

export async function performUpdate(machine: Machine, services = { sendTmuxCommand, sendSshCommand }) {}

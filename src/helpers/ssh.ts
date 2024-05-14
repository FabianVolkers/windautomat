import { $, ShellError, type ShellOutput } from "bun";
import type { Machine } from "../modules/machines/machines.schema";
import { logger } from "../logger";

export function privateKeyFileName(machineId: string) {
  return `/tmp/${machineId}.privkey`;
}

/**
 * Load a private key from bitwarden secrets and store in local file
 *
 * @param machine Machine object
 */
export async function createPrivateKeyFile(machine: Machine) {
  const { getSecret } = await import("../bitwarden");

  logger.debug(`Getting private key for machine ${machine.id} from bitwarden`);
  let privateKey = (await getSecret(machine.ssh_private_key__bitwarden_secret_id)) as string;

  if (!privateKey.endsWith("\n")) privateKey = privateKey + "\n";

  const filename = privateKeyFileName(machine.id);

  await $`touch ${filename} && chmod 0600 ${filename}`;
  await Bun.write(filename, privateKey);

  if (await Bun.file(filename).exists()) {
    logger.debug(`Wrote private key from bitwarden to ${filename}`);
  }
}

export async function sendTmuxCommand(machine: Machine, args: string[] | string, tmuxSession?: string) {
  let session = tmuxSession;
  if (!session) {
    session = crypto.randomUUID();
  }

  if (!tmuxSession) {
    logger.debug(`Creating new tmux session ${session}`);
    await sendSshCommand(machine, `tmux new-session -d -s ${session}`);
  }

  await sendSshCommand(machine, `tmux send-keys -t ${session}.0 "${Array.isArray(args) ? args.join(" ") : args}" ENTER`);

  logger.debug(`Sent command to tmux session ${session} on ${machine.id}`);

  return session;
}

export async function waitForTmuxSession(machine: Machine, waitForSignal: string, exitCodeFile: string, callback: Function) {
  const result = await sendSshCommand(machine, `tmux wait ${waitForSignal}; exit $(cat ${exitCodeFile})`);

  if (result) callback(result.exitCode);
}

export async function sendSshCommand(machine: Machine, args: string[] | string): Promise<ShellOutput | void> {
  const privateKeyFile = Bun.file(`${privateKeyFileName(machine.id)}`);

  if (!(await privateKeyFile.exists())) {
    logger.info(`No private key found for machine ${machine.id}`);
    await createPrivateKeyFile(machine);
  }

  try {
    const response = await $`ssh -oStrictHostKeyChecking=no -oIdentitiesOnly=yes -i ${privateKeyFile} windautomat@${machine.fqdn} \
      ${Array.isArray(args) ? args.join(" ") : args}`.quiet();

    return response;
  } catch (err: any) {
    logger.error(err, `ssh command failed with exit code ${err.exitCode}`);
  }
}

import { $, type ShellOutput } from "bun";
import type { Machine } from "../modules/machines/machines.schema";
import { logger } from "../logger";
import {
  checkIfTmuxSessionExists,
  createTmuxSession,
  getActiveTmuxSessionForMachine,
  updateTmuxSession
} from "../modules/tmuxSessions/tmuxSessions.logic";
import type { TmuxSession } from "../modules/tmuxSessions/tmuxSessions.schema";
import { getTask, updateTask } from "../modules/tasks/tasks.logic";

export function privateKeyFileName(machineId: string) {
  if (!machineId) {
    logger.error("machineId not specified");
    return;
  }
  return `/tmp/${machineId}.privkey`;
}

/**
 * Load a private key from bitwarden secrets and store in local file
 *
 * @param machine Machine object
 */
export async function createPrivateKeyFile(machine: Machine) {
  if (!machine) {
    logger.error("Machine not specified");
    return;
  }
  const { getSecret } = await import("../bitwarden");

  logger.debug(`Getting private key for machine ${machine.id}`);
  let privateKey = (await getSecret(machine.ssh_private_key__bitwarden_secret_id)) as string;

  if (!privateKey) {
    logger.error(`Unable to get private key for machine ${machine.id}`);
    return;
  }

  if (!privateKey.endsWith("\n")) privateKey = privateKey + "\n";

  const filename = privateKeyFileName(machine.id);
  if (filename) {
    await $`touch ${filename} && chmod 0600 ${filename}`;
    await Bun.write(filename, privateKey);

    if (await Bun.file(filename).exists()) {
      logger.debug(`Wrote private key from bitwarden to ${filename}`);
    }
  } else {
    logger.error(`Unable to get privatekey filename for ${machine.id}`);
  }
}

export async function getOrCreateTmuxSession(machine: Machine, tmuxSessionId?: string) {
  let session: TmuxSession | undefined;

  if (tmuxSessionId) {
    if (await checkIfTmuxSessionExists({ tmuxSessionId })) {
      logger.debug(`Using active tmux session ${tmuxSessionId}`);
      session = {
        id: tmuxSessionId,
        machine_id: machine.id,
        active: true
      };
    } else {
      logger.info("Passed tmux session does not exist");
    }
  } else {
    session = await getActiveTmuxSessionForMachine({ machineId: machine.id });
  }

  if (!session) {
    logger.debug(`Creating new tmux session`);
    session = await createTmuxSession({ machineId: machine.id });
  }

  return session;
}

export async function sendTmuxCommand(
  machine: Machine,
  args: string[] | string,
  callback: Function,
  taskId?: string
) {
  let session = await getOrCreateTmuxSession(machine);

  if (!session) {
    logger.error("No active tmux session available, aborting command");
    return;
  }

  if (taskId) {
    const task = await getTask({ id: taskId });
    task.options.tmux_session_id = session.id;

    const taskDTO = { id: task.id, options: task.options };

    await updateTask(taskDTO);
  }

  const waitForSignal = crypto.randomUUID();
  const exitCodeFile = `/tmp/${waitForSignal}`;

  const res = await sendSshCommand(
    machine,
    `tmux send-keys -t ${session.id}.0 "${Array.isArray(args) ? args.join(" ") : args}; \
    echo $? > ${exitCodeFile}; tmux wait -S ${waitForSignal}" ENTER`
  ).catch((e) => {
    logger.error(`Failed to send command to tmux session ${session?.id} on ${machine.id}`);
    callback(e.exitCode);
  });

  if (!res) return session;

  logger.debug(`Sent command to tmux session ${session.id} on ${machine.id}`);

  if (callback) {
    logger.debug(`Waiting for tmux to send signal ${waitForSignal}`);
    const result = await sendSshCommand(machine, `tmux wait ${waitForSignal}; exit $(cat ${exitCodeFile})`);
    if (result) {
      logger.debug(`Executing callback with exitcode ${result.exitCode}`);

      await callback(result.exitCode, session.id);
    }
  }

  session = await updateTmuxSession({ id: session.id, active: false });

  return session;
}

export async function sendSshCommand(
  machine: Machine,
  args: string[] | string,
  timeout?: number
): Promise<ShellOutput | void> {
  if (!machine) {
    logger.error("Machine not specified");
    return;
  }
  const privateKeyFile = Bun.file(`${privateKeyFileName(machine.id)}`);

  if (!(await privateKeyFile.exists())) {
    logger.info(`No local private key found for machine ${machine.id}`);
    await createPrivateKeyFile(machine);
  }

  const response =
    await $`ssh -oStrictHostKeyChecking=no -oIdentitiesOnly=yes -i ${privateKeyFile} windautomat@${machine.fqdn} \
    ${timeout ? `timeout ${timeout}` : ""} ${Array.isArray(args) ? args.join(" ") : args}`
      .nothrow()
      .quiet();

  return response;
  // try {
  // } catch (err: any) {
  //   logger.error(err, `ssh command failed with exit code ${err.exitCode}`);
  //   throw err;
  // }
}

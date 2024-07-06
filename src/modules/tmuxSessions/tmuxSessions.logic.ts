import { $, type ShellOutput } from "bun";
import { sql } from "../../db/sql";
import { createPrivateKeyFile, privateKeyFileName, sendSshCommand } from "../../helpers/ssh";
import { getMachine } from "../machines/machines.logic";
import type { TmuxSession, TmuxSessionUpdateDTO } from "./tmuxSessions.schema";
import { logger } from "../../logger";
import { config } from "../../config";
import type { ValidConfig } from "../../config/config.schema";

export async function getActiveTmuxSessionForMachine(params: { machineId: string }, services = { sql }) {
  const { machineId } = params;
  const { sql } = services;

  let [tmuxSession]: TmuxSession[] | undefined[] = await sql<TmuxSession[]>`
    SELECT
      *
    FROM
      windautomat.tmux_sessions
    WHERE
      machine_id = ${machineId}
      AND active = TRUE;
  `;

  if (!tmuxSession) {
    tmuxSession = await createTmuxSession({ machineId });
  }

  return tmuxSession;
}

// TODO: add sync tmux sessions function
export async function createTmuxSession(params: { machineId: string }, services = { sql, sendSshCommand }) {
  const { machineId } = params;
  const { sql, sendSshCommand } = services;

  const [tmuxSession] = await sql<TmuxSession[]>`
    INSERT INTO
      windautomat.tmux_sessions (machine_id)
    VALUES
      (${machineId})
    RETURNING
      *;
  `;

  const machine = await getMachine({ id: machineId });

  // ensure logs dir exists

  await sendSshCommand(machine, `mkdir -p ~/sessions`);

  const res = await sendSshCommand(
    machine,
    `tmux new-session -d -s ${tmuxSession.id} \\; pipe-pane 'cat > ~/sessions/${tmuxSession.id}.log'`
  );

  if (res && (res as ShellOutput).exitCode === 0) {
    logger.debug(`Created new tmux session ${tmuxSession.id} on ${machine.id}`);
    return tmuxSession;
  } else {
    // set tmux session to inactive
    return;
  }
}

export async function getTmuxSession(params: { tmuxSessionId: string }, services = { sql }) {
  const { tmuxSessionId } = params;
  const { sql } = services;

  const [tmuxSession] = await sql<TmuxSession[]>`
    SELECT
      *
    FROM
      windautomat.tmux_sessions
    WHERE
      id = ${tmuxSessionId};
  `;

  return tmuxSession;
}

export async function updateTmuxSession(params: TmuxSessionUpdateDTO, services = { sql }) {
  const { sql } = services;

  const tmuxSessionDTO = params;

  logger.debug(
    `Updating tmux session ${tmuxSessionDTO.id}: ${Object.entries(tmuxSessionDTO)
      .filter(([k, v]) => k !== "id")
      .map(([k, v]) => `${k} = ${typeof v !== "string" ? JSON.stringify(v) : v}`, "")}`
  );

  const [tmuxSession] = await sql<TmuxSession[]>`
    UPDATE windautomat.tmux_sessions
    SET
      ${sql(tmuxSessionDTO)}
    WHERE
      id = ${tmuxSessionDTO.id}
    RETURNING
      *;
  `;

  if (Object.hasOwn(tmuxSessionDTO, "active") && !tmuxSessionDTO.active) {
    const machine = await getMachine({ id: tmuxSession.machine_id });

    await sendSshCommand(machine, `tmux kill-session -t ${tmuxSession.id}`);

    await getTmuxSessionLog({ tmuxSessionId: tmuxSession.id });
  }

  return tmuxSession;
}

export async function checkIfTmuxSessionExists(
  params: { tmuxSessionId: string },
  services = { sql, sendSshCommand }
) {
  const { tmuxSessionId } = params;
  const { sql, sendSshCommand } = services;

  const tmuxSession = await getTmuxSession({ tmuxSessionId }, { sql });

  if (!tmuxSession) {
    logger.info(`TMUX session ${tmuxSessionId} does not exist in database`);
    return false;
  }

  if (!tmuxSession.active) {
    logger.info(`TMUX session ${tmuxSessionId} is no longer active`);
    return false;
  }

  const machine = await getMachine({ id: tmuxSession.machine_id });

  if (!machine) {
    logger.error(`Invalid machineId ${tmuxSession.machine_id}`);
    return false;
  }

  const res = await sendSshCommand(machine, `tmux has-session -t ${tmuxSessionId}`);

  if (res && (res as ShellOutput).exitCode !== 0) {
    logger.info(`Session ${tmuxSessionId} no longer exists on machine ${machine.id}`);
    await sql`
      UPDATE windautomat.tmux_sessions
      SET
        active = FALSE
      WHERE
        id = ${tmuxSessionId};
    `;
    return false;
  } else {
    return true;
  }
}

export async function getTmuxSessionLog(params: { tmuxSessionId: string }, services = { sendSshCommand }) {
  const { sendSshCommand } = services;
  const tmuxSession = await getTmuxSession(params);
  const machine = await getMachine({ id: tmuxSession.machine_id });

  if (!machine) {
    logger.error("Machine not specified");
    return;
  }
  const privateKeyFile = Bun.file(`${privateKeyFileName(machine.id)}`);

  if (!(await privateKeyFile.exists())) {
    logger.info(`No local private key found for machine ${machine.id}`);
    await createPrivateKeyFile(machine);
  }

  await $`mkdir -p ${(config as ValidConfig).TMUX_SESSIONS_LOG_DIR}`;

  await $`scp -oStrictHostKeyChecking=no -oIdentitiesOnly=yes -i ${privateKeyFile} windautomat@${machine.fqdn}:~/sessions/${tmuxSession.id}.log ${(config as ValidConfig).TMUX_SESSIONS_LOG_DIR}/${tmuxSession.id}`;
  // sendSshCommand(
  //   machine,
  //   `'cat > /var/windautomat/sessions_log/${tmuxSession.id}}' < ~/sessions/${tmuxSession.id}.log`
  // );
}

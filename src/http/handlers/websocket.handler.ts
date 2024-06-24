import type { ServerWebSocket } from "bun";
import { logger } from "../../logger";
import { getPtyProcess } from "../../pty";
import { getMachineForDeployment } from "../../modules/machines/machines.logic";
import { createPrivateKeyFile, privateKeyFileName } from "../../helpers/ssh";
import {
  checkIfTmuxSessionExists,
  createTmuxSession,
  getActiveTmuxSessionForMachine
} from "../../modules/tmuxSessions/tmuxSessions.logic";

let ptyProcess: any;

async function open(ws: ServerWebSocket<{ deploymentId: string }>) {
  const { deploymentId } = ws.data;
  if (!deploymentId) {
    ws.send("Needs deployment param");
    return;
  }

  logger.debug(`Opened websocket for deployment ${deploymentId}`);

  const machine = await getMachineForDeployment(deploymentId);

  if (!machine) {
    logger.warn(`No machine found for deployment ${deploymentId}`);
    ws.close();
    return;
  }

  let tmuxSession = await getActiveTmuxSessionForMachine({ machineId: machine.id });
  if (!tmuxSession) {
    logger.warn(`No tmux session available`);
    ws.close();
    return;
  }

  if (!(await checkIfTmuxSessionExists({ tmuxSessionId: tmuxSession.id }))) {
    logger.debug(`Machine ${machine.id} has no active tmux session, creating new session`);
    tmuxSession = await createTmuxSession({ machineId: machine.id });
  }

  if (!tmuxSession) {
    logger.error("No tmux session to connect to");
    return;
  }

  await createPrivateKeyFile(machine);

  logger.info(`Connecting web terminal to machine ${machine.id} at ${machine.fqdn}`);
  ptyProcess =
    getPtyProcess(`ssh -oStrictHostKeyChecking=no -oIdentitiesOnly=yes -i ${privateKeyFileName(machine.id)} windautomat@${machine.fqdn} \
  -t "tmux set -g status off; tmux a -t ${tmuxSession.id}" `);

  ptyProcess.onData((data: string) => {
    ws.send(data);
  });
}

function message(ws: ServerWebSocket, message: string | ArrayBuffer | Uint8Array) {
  if (!ptyProcess) {
    logger.info("ptyProcess is not ready");
  } else {
    ptyProcess.write(message as string);
  }
}

function close(ws: ServerWebSocket) {
  logger.debug("WebSocket closed, killing pty");
  ptyProcess.kill();
}

export const websocketHandler = {
  open,
  message,
  close
};

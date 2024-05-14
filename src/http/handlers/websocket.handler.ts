import type { ServerWebSocket } from "bun";
import { logger } from "../../logger";
import { getPtyProcess } from "../../pty";
import { getMachineForDeployment } from "../../modules/machines/machines.logic";
import { sql } from "../../db/sql";
import { createPrivateKeyFile, privateKeyFileName } from "../../helpers/ssh";

let ptyProcess: any;

async function open(ws: ServerWebSocket<{ deploymentId: string }>) {
  const { deploymentId } = ws.data;
  if (!deploymentId) {
    ws.send("Needs deployment param");
    return;
  }

  logger.debug(`Opened websocket for deployment ${deploymentId}`);

  const machine = await getMachineForDeployment(deploymentId, { sql });

  // const tmuxSession = await getActiveTmuxSessionForMachine(machine.id);

  await createPrivateKeyFile(machine);

  logger.info(`Connecting web terminal to machine ${machine.id} at ${machine.fqdn}`);
  ptyProcess =
    getPtyProcess(`ssh -oStrictHostKeyChecking=no -oIdentitiesOnly=yes -i ${privateKeyFileName(machine.id)} windautomat@${machine.fqdn} \
  -t "tmux set -g status off; tmux a -t 62638922-5d2f-42af-989b-d21c86fe93f3" `);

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

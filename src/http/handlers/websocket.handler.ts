import type { ServerWebSocket } from "bun";
import { logger } from "../../logger";
import { getPtyProcess } from "../../pty";
import { getMachineForDeployment } from "../../modules/machines/machines.logic";
import { sql } from "../../db/sql";
import { createPrivateKeyFile, privateKeyFileName } from "../../helpers/ssh";

let ptyProcess: any;

async function open(ws: ServerWebSocket<{ deploymentId: string }>) {
  if (!ws.data) {
    ws.send("Needs deployment param");
    return;
  }

  logger.debug(`Opened websocket for deployment ${ws.data.deploymentId}`);

  const machine = await getMachineForDeployment(ws.data.deploymentId, { sql });

  await createPrivateKeyFile(machine);

  logger.info(`Connecting web terminal to machine ${machine.id} at ${machine.fqdn}`);
  ptyProcess = getPtyProcess(`ssh -oStrictHostKeyChecking=no -oIdentitiesOnly=yes -i ${privateKeyFileName(machine.id)} windautomat@${machine.fqdn} \
  -t "tmux set -g status off; tmux a -t d3853be6-cb8e-4f03-b38d-199fa912ae4b" `);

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

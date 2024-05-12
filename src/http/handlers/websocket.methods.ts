import type { ServerWebSocket } from "bun";
import { logger } from "../../logger";
// import { ptyProcess } from "../../pty";
import { spawn } from "../../pty/botchUpPty";
import { getPtyProcess } from "../../pty";
import type { Machine } from "../../modules/machines/machines.schema";
import { socketMachine } from "..";

let ptyProcess: any;

const privateKeyFile = "/tmp/a9b4c396-a5a9-41d9-9db4-b05a5b77b111.privkey";
const fqdn = "10.25.10.67";

function open(ws: ServerWebSocket<{ deploymentId: string }>) {
  if (!ws.data) {
    ws.send("Needs deployment param");
    return;
  }
  logger.debug(`Opened websocket for deployment ${ws.data.deploymentId}`);
  ptyProcess = getPtyProcess(`ssh -oStrictHostKeyChecking=no -oIdentitiesOnly=yes -i ${privateKeyFile} windautomat@${fqdn} \
  -t "tmux set -g status off; tmux a -t d3853be6-cb8e-4f03-b38d-199fa912ae4b" `);
  ptyProcess.onData((data: string) => {
    ws.send(data);
  });
}

function message(ws: ServerWebSocket, message: string | ArrayBuffer | Uint8Array) {
  ptyProcess.write(message as string);
  // ws.send(message)
}

function close(ws: ServerWebSocket) {
  logger.debug("WebSocket closed, killing pty");
  ptyProcess.kill();
}

export const websocketMethods = {
  open,
  message,
  close
};

import type { ServerWebSocket } from "bun";
import { logger } from "../../logger";
// import { ptyProcess } from "../../pty";
import { spawn } from "../../pty/botchUpPty";
import { getPtyProcess } from "../../pty";

let ptyProcess: any;

function open(ws: ServerWebSocket) {
  logger.debug("Opened websocket");
  ptyProcess = getPtyProcess();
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

export const websocketHandler = {
  open,
  message,
  close
};

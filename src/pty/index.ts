import { spawn } from "./botchUpPty";
import type { ServerWebSocket } from "bun";
import { logger } from "../logger";

logger.debug("starting websocket server on port 3000");
// Bun.serve({
//     fetch(req, server) {
//         // upgrade the request to a WebSocket
//         if (server.upgrade(req)) {
//           return; // do not return a Response
//         }
//         return new Response("Upgrade failed", { status: 500 });
//       },
//     websocket: {
//         open(ws){
//             ptyProcess.onData((data) => {
//                 logger.debug(data, `Sending data to frontend`)
//                 sendMessage(ws, data)
//             })
//         },
//         message(ws, message){
//             // ws.send(message)
//             logger.debug(message, "Received data from frontend")
//             handleIncoming(message)
//         }
//     }
// })

const shell = "bash";

export const getPtyProcess = (startupCmd?: string) =>
  spawn(
    shell,
    [],
    {
      //   name: 'xterm-256color',
      cols: 80,
      rows: 30,
      cwd: process.env.HOME,
      env: process.env,
      encoding: "utf-8"
    },
    startupCmd
  );

// ptyProcess.onData((data) => {
//     sendMessage()
//   process.stdout.write(data);
// });

// ptyProcess.write('ls\r');
// ptyProcess.resize(100, 40);
// ptyProcess.write('ls\r');

// import { type ILogger, LogService, MatrixClient } from "matrix-bot-sdk";

// import { client } from ".";
// import { config } from "../../config";
// import { logger } from "../../logger";
// import type { ValidConfig } from "../../config/config.schema";

// const altLogger: ILogger = {
//   info(module: string, ...messageOrObject: any[]) {
//     logger.info(messageOrObject);
//   },
//   warn(module: string, ...messageOrObject: any[]) {
//     logger.warn(messageOrObject);
//   },
//   error(module: string, ...messageOrObject: any[]) {
//     logger.error(messageOrObject);
//   },
//   debug(module: string, ...messageOrObject: any[]) {
//     logger.debug(messageOrObject);
//   },
//   trace(module: string, ...messageOrObject: any[]) {
//     logger.trace(messageOrObject);
//   }
// };

// LogService.setLogger(altLogger);

// const commands: { [index: string]: (event: any, matrixClient?: MatrixClient) => void } = {
//   help: (event, matrixClient: MatrixClient = client) => {
//     const roomId = (config as ValidConfig).MATRIX_ROOM_ID;
//     if (!roomId) throw new Error("Missing matrix room id");
//     client.replyHtmlNotice(
//       roomId,
//       event,
//       `
//             <h1>WindAutomat Help</h1>

//             <h2>Commands</h2>
//             <a href="https://code.berlin">CODE</a>
//             <pre>
// !help       this help message</pre>
//         `
//     );
//   }
// };

// function handleCommand(command: string, event: any, matrixClient: MatrixClient = client) {
//   const body = event["content"]["body"];
//   const args: string[] = body.split(" ");
//   const commandHandler = commands[command];
//   if (!commandHandler) {
//     logger.warn("Command not found");
//     return;
//   }
//   commandHandler({ ...event, args });
// }

// function handleMessage(
//   roomId: string,
//   event: { event_id: string; sender: string; content: { body: string } }
// ) {
//   logger.debug(`Handling message event ${event.event_id} in room ${roomId} from ${event.sender}`);
//   if (roomId !== (config as ValidConfig).MATRIX_ROOM_ID) {
//     logger.info("Received message in wrong room");
//     return;
//   }

//   const sender = event["sender"];
//   const body = event["content"]["body"];

//   const command = body.split(" ")[0].slice(1);
//   if (!(command in commands)) {
//     logger.debug("Received message that isn't command");
//     return;
//   }

//   handleCommand(command, event);
// }

// export function registerMessageEvent(matrixClient: MatrixClient = client) {
//   logger.debug("Registering message event");
//   matrixClient.on("room.message", handleMessage);
// }

// export async function pingCommand() {
//   return;
// }

// import {
//   AutojoinRoomsMixin,
//   MatrixClient,
//   // RustSdkCryptoStorageProvider,
//   SimpleFsStorageProvider
// } from "matrix-bot-sdk";

// import { logger } from "../../logger";
// import { registerMessageEvent } from "./commands";
// import { isFeatureEnabled } from "../../helpers/featureFlags";
// import type { ValidConfig } from "../../config/config.schema";

// // workaround to get .node file for matrix crypto module
// // try {
// //   const napiDarwinArm64 = require("../../../node_modules/@matrix-org/matrix-sdk-crypto-nodejs/matrix-sdk-crypto.darwin-arm64.node");
// // } catch (e) {
// //   logger.debug(e);
// // }

// // try {
// //   const napiDarwinX64 = require("../../../node_modules/@matrix-org/matrix-sdk-crypto-nodejs/matrix-sdk-crypto.darwin-x64.node");
// // } catch (e) {
// //   logger.debug(e);
// // }

// // try {
// //   const napiLinuxX64 = require("../../../node_modules/@matrix-org/matrix-sdk-crypto-nodejs/matrix-sdk-crypto.linux-x64-gnu.node");
// // } catch (e) {
// //   logger.debug(e);
// // }

// // import { matrixLogin } from './auth';

// // await matrixLogin()

// export let client: MatrixClient;

// export async function setupMatrixIntegration() {
//   if (isFeatureEnabled("matrix")) {
//     const { config } = await import("../../config");
//     const { sendMessage } = await import("./message");
//     const homeserverUrl = (config as ValidConfig).MATRIX_HOMESERVER_URL;
//     const accessToken = (config as ValidConfig).MATRIX_ACCESS_TOKEN;

//     if (!homeserverUrl || !accessToken) {
//       logger.error("Unable to start matrix client without homerserver url or access token");
//       return;
//     }

//     const storage = new SimpleFsStorageProvider("bot.json");
//     // const crypto = new RustSdkCryptoStorageProvider("crypto_sled", 0);

//     client = new MatrixClient(homeserverUrl, accessToken, storage);

//     // const joinedRooms = await client.getJoinedRooms();
//     // await client.crypto.prepare(joinedRooms); // init crypto because we're doing things before the client is started

//     client.on("room.failed_decryption", async (roomId: string, event: any, e: Error) => {
//       logger.error(e, `Failed to decrypt ${roomId} ${event["event_id"]}`);
//     });
//     AutojoinRoomsMixin.setupOnClient(client);
//     await client.start();
//     logger.info("Matrix Client started!");

//     const whoami = await client.getWhoAmI();
//     logger.debug(`Logged in to matrix as ${whoami.user_id} on device ${whoami.device_id}`);

//     registerMessageEvent(client);
//   } else {
//     logger.info("Matrix feature is disabled by feature flag");
//   }

//   // sendMessage("updateAvailable", {instance: "opnsense.oer", updateUrl: "https//:frontend.com"})
//   // registerMessageEvent(client)
// }

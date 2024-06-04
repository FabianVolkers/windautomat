import {
  AutojoinRoomsMixin,
  MatrixClient,
  RustSdkCryptoStorageProvider,
  SimpleFsStorageProvider
} from "matrix-bot-sdk";

import { config } from "../../config";
import { logger } from "../../logger";
import { registerMessageEvent } from "./commands";
import { sendMessage } from "./message";
import { isFeatureEnabled } from "../../helpers/featureFlags";
import type { ValidConfig } from "../../config/config.schema";

// import { matrixLogin } from './auth';

// await matrixLogin()

const homeserverUrl = (config as ValidConfig).MATRIX_HOMESERVER_URL || "http:localhost";
const accessToken = (config as ValidConfig).MATRIX_ACCESS_TOKEN || "1234";

const storage = new SimpleFsStorageProvider("bot.json");
const crypto = new RustSdkCryptoStorageProvider("crypto_sled", 0);

export const client = new MatrixClient(homeserverUrl, accessToken, storage);

// const joinedRooms = await client.getJoinedRooms();
// await client.crypto.prepare(joinedRooms); // init crypto because we're doing things before the client is started

client.on("room.failed_decryption", async (roomId: string, event: any, e: Error) => {
  logger.error(e, `Failed to decrypt ${roomId} ${event["event_id"]}`);
});

export function setupMatrixIntegration() {
  if (isFeatureEnabled("matrix")) {
    AutojoinRoomsMixin.setupOnClient(client);
    client.start().then(() => logger.info("Matrix Client started!"));
    client
      .getWhoAmI()
      .then((whoami) =>
        logger.debug(`Logged in to matrix as ${whoami.user_id} on device ${whoami.device_id}`)
      );

    registerMessageEvent(client);
  } else {
    logger.info("Matrix feature is disabled by feature flag");
  }

  // sendMessage("updateAvailable", {instance: "opnsense.oer", updateUrl: "https//:frontend.com"})
  // registerMessageEvent(client)
}

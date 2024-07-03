import { config } from "./config";
import { logger } from "./logger";
import { unlock } from "./modules/encryption/encryption.logic";
import { startFullServer, startUnlockServer } from "./server";

export async function serverEntrypoint() {
  logger.debug("Starting server...");

  let unlockServer: any;

  if (config.I_AM_STUPID_AND_I_DONT_WANT_ENCRYPTION_AT_REST_SO_HERE_IS_THE_MASTER_PASWORD) {
    logger.warn("Automatically unlocking full server");
    unlock({ password: config.I_AM_STUPID_AND_I_DONT_WANT_ENCRYPTION_AT_REST_SO_HERE_IS_THE_MASTER_PASWORD });
  } else {
    unlockServer = await startUnlockServer();
  }

  let i = 0;

  const intervalID = setInterval(async () => {
    i++;
    if (config.BITWARDEN_ACCESS_TOKEN) {
      // start server with all methods
      config.UNLOCKED = true;
      await startFullServer(intervalID, unlockServer);
    } else {
      if (i === 0) logger.info("Waiting for unlock");
    }
  }, 1000);
}

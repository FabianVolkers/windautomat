import { config, loadInitialConfig, reloadConfig } from "./config";
import { startHttpServer } from "./http";
import { setupMatrixIntegration } from "./integrations/matrix";
import { logger, setLogger } from "./logger";
import { registerMethods, registerUnlock } from "./modules";
import { server } from "./rpc";
import { registerRoutes } from "./http/router";
import { getCommand, loadCmdLineArgs, cli, values, positionals } from "./cli";
import { unlock } from "./modules/bitlocker/bitlocker.logic";
import { startFullServer, startUnlockServer } from "./server";

let unlockServer: any;
let intervalID: Timer;

function detectEnv() {
  loadCmdLineArgs();
  return positionals.length > 2 ? "cli" : "server";
}

async function main() {
  const runningEnv = detectEnv();
  setLogger(runningEnv);

  logger.debug(`Detected execution environment ${runningEnv}`);

  await loadInitialConfig();

  if (!positionals[1].endsWith("index.ts")) {
    logger.debug("Running from compiled executable");
  }

  if (runningEnv === "cli") {
    logger.debug("Starting CLI...");

    await cli(values, positionals);

    return;
  }

  logger.debug("Starting server...");

  // client.start().then(() => logger.info("Matrix Client started!"));

  // setupMatrixIntegration();

  // import { sendMessage } from "./integrations/matrix/message";
  // sendMessage("updateAvailable", {instance: "opnsense.oer", updateUrl: "https//:frontend.com"})

  // before unlock

  if (config.I_AM_STUPID_AND_I_DONT_WANT_ENCRYPTION_AT_REST_SO_HERE_IS_THE_MASTER_PASWORD) {
    logger.warn("Automatically unlocking full server");
    unlock({ password: config.I_AM_STUPID_AND_I_DONT_WANT_ENCRYPTION_AT_REST_SO_HERE_IS_THE_MASTER_PASWORD });
  } else {
    unlockServer = await startUnlockServer();
  }

  let i = 0;

  intervalID = setInterval(() => {
    i++;
    if (config.BITWARDEN_ACCESS_TOKEN) {
      // start server with all methods
      startFullServer(intervalID, unlockServer);
    } else {
      if (i % 5 === 0) logger.info("Waiting for unlock");
    }
  }, 1000);
}

main();

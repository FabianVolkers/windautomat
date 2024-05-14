import { config, loadInitialConfig, reloadConfig } from "./config";
import { startHttpServer } from "./http";
import { setupMatrixIntegration } from "./integrations/matrix";
import { logger } from "./logger";
import { registerMethods, registerUnlock } from "./modules";
import { server } from "./rpc";
import { registerRoutes } from "./http/router";
import { getCommand, getCmdLineArgs } from "./cli";
import { unlock } from "./modules/bitlocker/bitlocker.logic";
import { startFullServer, startUnlockServer } from "./server";

let PORT: number;
let unlockServer: any;
let intervalID: Timer;

async function main() {
  await loadInitialConfig();
  PORT = config.PORT || 8080;

  const { values, positionals } = getCmdLineArgs();

  if (!positionals[1].endsWith("index.ts")) {
    logger.debug("Running from single executable");
  }

  if (positionals.length > 2) {
    logger.debug("Commandline args detected, starting CLI interface");
    // hand off to cli/index.ts
    const cmd = getCommand(positionals.slice(2));
    cmd();
    process.stdout.write("Please enter the master password: ");
    let masterPassword;
    for await (const line of console) {
      masterPassword = line;
      break;
    }

    //start cli
    // after cli process is finished, return
    return;
  }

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

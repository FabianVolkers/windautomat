import figlet from "figlet";

import { config, loadInitialConfig, reloadConfig } from "./config";
import { startHttpServer } from "./http";
import { setupMatrixIntegration } from "./integrations/matrix";
import { logger } from "./logger";
import { registerMethods, registerUnlock } from "./modules";
import { server } from "./rpc";
import { registerRoutes } from "./http/router";

let PORT: number;
let unlockServer: any;
let intervalID: Timer;

async function startServer(id: Timer = intervalID) {
  clearInterval(id);

  logger.info("Stopping unlock server");
  unlockServer.stop(true);

  await reloadConfig();

  registerMethods(server);

  await registerRoutes();

  logger.info(`Starting full server on port ${PORT}...`);
  startHttpServer(PORT);
}

async function main() {
  await loadInitialConfig();
  PORT = config.PORT || 8080;

  console.log(figlet.textSync("WindAutomat"));

  // client.start().then(() => logger.info("Matrix Client started!"));

  // setupMatrixIntegration();

  // import { sendMessage } from "./integrations/matrix/message";
  // sendMessage("updateAvailable", {instance: "opnsense.oer", updateUrl: "https//:frontend.com"})

  // before unlock
  logger.info(`Starting unlock server on port ${PORT}...`);
  registerUnlock(server);
  await registerRoutes();
  unlockServer = startHttpServer(PORT);

  if (config.I_AM_STUPID_AND_I_DONT_WANT_ENCRYPTION_AT_REST_SO_HERE_IS_THE_MASTER_PASWORD) {
    logger.warn("Automatically unlocking full server");
    await fetch(`http://localhost:${PORT}/json-rpc`, {
      method: "POST",
      body: JSON.stringify({
        jsonrpc: "2.0",
        method: "unlock",
        params: {
          password: config.I_AM_STUPID_AND_I_DONT_WANT_ENCRYPTION_AT_REST_SO_HERE_IS_THE_MASTER_PASWORD
        },
        id: 3
      })
    });
  }

  let i = 0;

  intervalID = setInterval(() => {
    i++;
    if (config.BITWARDEN_ACCESS_TOKEN) {
      // start server with all methods
      startServer();
    } else {
      if (i % 5 === 0) logger.info("Waiting for unlock");
    }
  }, 1000);
}

main();

import { config, loadInitialConfig, reloadConfig } from "./config";
import { startHttpServer } from "./http";
import { setupMatrixIntegration } from "./integrations/matrix";
import { logger, setLogger } from "./logger";
import { registerMethods, registerUnlock } from "./modules";
import { server } from "./rpc";
import { registerRoutes } from "./http/router";
import { getCommand, loadCmdLineArgs, values, positionals } from "./cli";
import { unlock } from "./modules/bitlocker/bitlocker.logic";
import { startFullServer, startUnlockServer } from "./server";
import { serverEntrypoint } from "./entrypoint.server";
import { cliEntrypoint } from "./entrypoint.cli";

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

    await cliEntrypoint();

    return;
  }

  serverEntrypoint();

  // client.start().then(() => logger.info("Matrix Client started!"));

  // setupMatrixIntegration();

  // import { sendMessage } from "./integrations/matrix/message";
  // sendMessage("updateAvailable", {instance: "opnsense.oer", updateUrl: "https//:frontend.com"})

  // before unlock
}

main();

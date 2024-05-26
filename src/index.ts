import { loadInitialConfig } from "./config";
import { setupMatrixIntegration } from "./integrations/matrix";
import { logger, setLogger } from "./logger";
import { serverEntrypoint } from "./entrypoint.server";
import { cliEntrypoint } from "./entrypoint.cli";
import { parseArgs } from "util";

function detectEnv() {
  let { positionals } = parseArgs({ args: Bun.argv, strict: false, allowPositionals: true });
  return positionals.length > 2 ? "cli" : "server";
}

async function main() {
  const runningEnv = detectEnv();
  setLogger(runningEnv);

  logger.debug(`Detected execution environment ${runningEnv}`);

  await loadInitialConfig();

  if (runningEnv === "cli") {
    logger.debug("Starting CLI...");

    await cliEntrypoint();

    process.exit(0);
  }

  await serverEntrypoint();

  // client.start().then(() => logger.info("Matrix Client started!"));

  // setupMatrixIntegration();

  // import { sendMessage } from "./integrations/matrix/message";
  // sendMessage("updateAvailable", {instance: "opnsense.oer", updateUrl: "https//:frontend.com"})

  // before unlock
}

main();

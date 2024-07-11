import type { Server } from "bun";
import { config, reloadConfig } from "./config";
import { startHttpServer } from "./http";
import { registerRoutes } from "./http/router";
import { logger } from "./logger";
import { registerMethods, registerUnlock } from "./modules";
import { server, type IServerParams } from "./rpc";
import { registerTaskListener } from "./modules/tasks";
import { registerJsxPages } from "./http/handlers/jsx.handler";
import { registerCronJobs } from "./cron";
import type { JSONRPCServer } from "json-rpc-2.0";
// import { setupMatrixIntegration } from "./integrations/matrix";

export async function startFullServer(intervalId: Timer, unlockServer: Server) {
  clearInterval(intervalId);

  // if (unlockServer) {
  //   logger.info("Stopping unlock server");
  //   unlockServer.stop(true);
  // }

  await reloadConfig();

  await registerMethods(server as JSONRPCServer<IServerParams>);

  await registerRoutes();

  await registerJsxPages();

  await registerTaskListener();

  await registerCronJobs();

  // await setupMatrixIntegration();

  logger.info(`Starting full server on port ${config.PORT}...`);
  await startHttpServer(config.PORT, unlockServer);
}

export async function startUnlockServer() {
  logger.info(`Starting unlock server on port ${config.PORT}...`);
  registerUnlock(server);
  await registerRoutes();
  return await startHttpServer(config.PORT);
}

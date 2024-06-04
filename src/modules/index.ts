import { JSONRPCServer } from "json-rpc-2.0/dist/server";

import { logger } from "../logger";
import type { IServerParams, UnlockServerParams } from "../rpc";
import { lock, unlock } from "./encryption/encryption.methods";

// export const modules = enabledModules;
export let modules: { [index: string]: any } = {};

export const registerMethods = async (server: JSONRPCServer<IServerParams>) => {
  const { enabledModules } = await import("./enabledModules");
  modules = enabledModules;
  const { enabledRPCMethods } = await import("./enabledRPCMethods");
  for (const methodName in enabledRPCMethods) {
    logger.info("Enabling " + methodName + "...");
    server.addMethod(methodName, enabledRPCMethods[methodName]);
  }
};

export const registerUnlock = (server: JSONRPCServer<UnlockServerParams>) => {
  logger.info("Enabling unlock...");
  server.addMethod("unlock", unlock);
  server.addMethod("lock", lock);
};

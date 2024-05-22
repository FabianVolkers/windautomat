import { JSONRPCServer } from "json-rpc-2.0/dist/server";

import { logger } from "../logger";
import type { IServerParams } from "../rpc";
import { lock, unlock } from "./encryption/encryption.methods";

// export const modules = enabledModules;
export let modules = {};

export type AbstractConfig = {
  [index: string]: any;
};

export const registerMethods = async (server: JSONRPCServer<IServerParams>) => {
  const { enabledModules } = await import("./enabledModules");
  modules = enabledModules;
  const { enabledMethods } = await import("./enabledMethods");
  for (const methodName in enabledMethods) {
    logger.info("Enabling " + methodName + "...");
    server.addMethod(methodName, enabledMethods[methodName]);
  }
};

export const registerUnlock = (server: JSONRPCServer<IServerParams>) => {
  logger.info("Enabling unlock...");
  server.addMethod("unlock", unlock);
  server.addMethod("lock", lock);
};

import { JSONRPCServer } from "json-rpc-2.0/dist/server";

import { logger } from "../logger";
import type { IServerParams } from "../rpc";
import { enabledMethods } from "./enabledMethods";
import { enabledModules } from "./enabledModules";
import { lock, unlock } from "./bitlocker/bitlocker.methods";

export const modules = enabledModules;

export type AbstractConfig = {
  [index: string]: any;
};

export const registerMethods = (server: JSONRPCServer<IServerParams>) => {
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

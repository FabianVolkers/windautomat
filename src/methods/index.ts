import { JSONRPCServer } from "json-rpc-2.0/dist/server";

import { logger } from "../logger";
import type { IServerParams } from "../rpc";
import { enabledMethods } from "./enabledMethods";

export const registerMethods = (server: JSONRPCServer<IServerParams>) => {
  for (const methodName in enabledMethods) {
    logger.info("Enabling " + methodName + "...");
    server.addMethod(methodName, enabledMethods[methodName]);
  }
};

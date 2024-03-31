import { JSONRPCServer } from "json-rpc-2.0/dist/server";
import type { IServerParams } from "../rpc";
import { enabledMethods } from "./enabledMethods";
import { logger } from "../logger";


export const registerMethods = (server: JSONRPCServer<IServerParams>) => {
    for (const methodName in enabledMethods) {
        logger.info("Enabling " + methodName + "...")
        server.addMethod(methodName, enabledMethods[methodName])
    }
}
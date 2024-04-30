import { type JSONRPCRequest, JSONRPCServer } from "json-rpc-2.0";

import { sql } from "./db/sql";
import { loadConfig } from "./helpers";
import { logger } from "./logger";
import { registerMethods, registerUnlock } from "./modules";
import { modules } from "./modules";
import { cryptr } from "./cryptr";
import { initialConfig } from "./config";

// import { makeId } from "./utils";
// import { exceptionMiddleware } from "./errors";
// import { writeJsonRPCRequestTimer } from "./metrics";

export interface IServerParams {
  user: {
    subjectId: string;
    role: "MOD" | "USER";
  };
  services: {
    sql: typeof sql;
    loadConfig: typeof loadConfig;
    cryptr: typeof cryptr
    // makeId: typeof makeId,
  };
  modules: typeof modules;
}

export const server = new JSONRPCServer<IServerParams>({
  errorListener: (message: string, data: unknown): void => {
    logger.error(data, message);
  }
});

// server.applyMiddleware(exceptionMiddleware)
// if(initialConfig.UNLOCKED) {
//   registerMethods(server);
// } else {
//   registerUnlock(server);
// }

export const handleRequest = async (request: JSONRPCRequest, params: IServerParams) => {
  const jsonRPCResponse = await server.receive(request, params);
  return jsonRPCResponse;
};

export const invokeManually = async (
  jsonRPCRequest: JSONRPCRequest,
  subjectId: string,
  injectedServices?: Partial<IServerParams["services"]>,
  injectedModules?: Partial<IServerParams["modules"]>
) => {
  const user: IServerParams["user"] = { subjectId, role: "USER" };
  // const services = { ...{ sql, makeId, writeJsonRPCRequestTimer }, ...injectedServices }
  const services = { ...{ sql, loadConfig, cryptr }, ...injectedServices };

  try {
    const jsonRPCResponse = await server.receive(jsonRPCRequest, {
      user,
      services,
      modules: { ...modules, ...injectedModules }
    });
    if (jsonRPCResponse) {
      if (jsonRPCResponse.error) throw jsonRPCResponse.error;

      return jsonRPCResponse.result;
    }
    return true;
  } catch (err: any) {
    console.error(err);
  }
};

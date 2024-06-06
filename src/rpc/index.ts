import { type JSONRPCRequest, JSONRPCServer } from "json-rpc-2.0";

import { loadConfig } from "../helpers";
import { logger } from "../logger";
import { modules } from "../modules";
import { cryptr } from "../cryptr";
import type { Sql } from "postgres";

// import { makeId } from "./utils";
// import { exceptionMiddleware } from "./errors";
// import { writeJsonRPCRequestTimer } from "./metrics";

export interface UnlockServerParams {
  services: {
    cryptr: typeof cryptr;
  };
}

export interface IServerParams extends UnlockServerParams {
  user: {
    subjectId: string;
    role: "MOD" | "USER";
  };
  services: {
    sql: Sql;
    loadConfig: typeof loadConfig;
    cryptr: typeof cryptr;
    // makeId: typeof makeId,
  };
  modules: typeof modules;
}

export const server = new JSONRPCServer<UnlockServerParams | IServerParams>({
  errorListener: (message: string, data: unknown): void => {
    logger.error(data, message);
  }
});

// server.applyMiddleware(exceptionMiddleware)
// if(initialConfig.BITWARDEN_ACCESS_TOKEN) {
//   registerMethods(server);
// } else {
//   registerUnlock(server);
// }

export const handleRequest = async (request: JSONRPCRequest, params: UnlockServerParams | IServerParams) => {
  const jsonRPCResponse = await server.receive(request, params);
  return jsonRPCResponse;
};

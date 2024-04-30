import { json, send } from "@giesf/micro-slim";
import type { JSONRPCRequest } from "json-rpc-2.0";

import type { RequestHandler } from "..";
import { sql } from "../../db/sql";
// import { makeId } from "../../utils";
// import { writeJsonRPCRequestTimer } from "../../metrics";
import { logger } from "../../logger";
import { modules } from "../../modules";
// import { getUserForReq } from "../../auth";
import { handleRequest } from "../../rpc";
import { cryptr } from "../../cryptr";

export const jsonRPCHandler: RequestHandler = async (req, res) => {
  const requestStartTime = Date.now();
  // const user = await getUserForReq(req);

  // if (!user) {
  //   res.statusCode = 401;
  //   send(res, res.statusCode, { err: "Not Authorized" });
  //   return res;
  // }
  const user: { subjectId: string; role: "USER" | "MOD" } = {
    subjectId: "1234",
    role: "USER"
  };

  const services = { sql, cryptr };

  const jsonRPCRequest = (await json(req)) as JSONRPCRequest;
  const jsonRPCResponse = await handleRequest(jsonRPCRequest, {
    user,
    services,
    modules
  });

  // writeJsonRPCRequestTimer(jsonRPCRequest, jsonRPCResponse, requestStartTime)

  res.statusCode = jsonRPCResponse ? 200 : 204;
  send(res, res.statusCode, jsonRPCResponse);
  logger.info(`${res.statusCode} ${req.method} ${req.url} ${jsonRPCRequest.id} ${jsonRPCRequest.method}`);

  return res;
};

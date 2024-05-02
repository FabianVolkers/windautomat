import { json, send } from "@giesf/micro-slim";
import type { JSONRPCRequest } from "json-rpc-2.0";

import type { Handler, RequestHandler } from "..";
import { sql } from "../../db/sql";
// import { makeId } from "../../utils";
// import { writeJsonRPCRequestTimer } from "../../metrics";
import { logger } from "../../logger";
import { modules } from "../../modules";
// import { getUserForReq } from "../../auth";
import { handleRequest } from "../../rpc";
import { cryptr } from "../../cryptr";

export const jsonRPCHandler: Handler = async (req: Request) => {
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

  const jsonRPCRequest = (await req.json()) as JSONRPCRequest;
  const jsonRPCResponse = await handleRequest(jsonRPCRequest, {
    user,
    services,
    modules
  });

  const res = new Response(JSON.stringify(jsonRPCResponse), { status: jsonRPCResponse ? 200 : 204 });

  // writeJsonRPCRequestTimer(jsonRPCRequest, jsonRPCResponse, requestStartTime)

  // send(res, res.statusCode, jsonRPCResponse);
  logger.info(`${res.status} ${req.method} ${req.url} ${jsonRPCRequest.id} ${jsonRPCRequest.method}`);

  return res;
};

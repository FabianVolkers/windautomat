import http, { IncomingMessage, ServerResponse } from "http";
import { serve, send, json } from "@giesf/micro-slim";

import { jsonRPCHandler } from "./handlers/jsonrpc.handler";
// import { metricsHandler } from "./handlers/metrics.handler";
import { optionsRequestHandler } from "./handlers/options.handler";

import { corsWrapper } from "../cors";
// import { writeHttpRequestTimer } from "../metrics";
import { logger } from "../logger";

export type RequestHandler = (req: IncomingMessage, res: ServerResponse<IncomingMessage>) => Promise<ServerResponse<IncomingMessage>>

export type RoutingTable = { [index: string]: RequestHandler }

const routingTable: RoutingTable = {
  // '/metrics': metricsHandler,
  '/json-rpc': jsonRPCHandler
}

const server = new http.Server( 
  serve(
    corsWrapper(async (req: IncomingMessage, res: ServerResponse<IncomingMessage>) => {
      const requestStartTime = Date.now();

      if (req.method === "OPTIONS") {
        res = await optionsRequestHandler(req, res)
        // writeHttpRequestTimer(req, res, requestStartTime);
        logger.info(`${res.statusCode} ${req.method} ${req.url}`)
        return
      }

      const handler: RequestHandler | undefined = routingTable[req.url || ""]
      if (handler) {
        res = await handler(req, res)
      }
      else {
        res.statusCode = 404
        send(res, res.statusCode, { error: "Not found" })
        logger.info(`${res.statusCode} ${req.method} ${req.url}`)
      }

      // writeHttpRequestTimer(req, res, requestStartTime);
      
    })
  )
);

export const startHttpServer = (port: any) => server.listen(port);
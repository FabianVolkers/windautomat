import { send, serve } from "@giesf/micro-slim";
import http, { IncomingMessage, ServerResponse } from "http";

import { corsWrapper } from "../cors";
import { logger } from "../logger";
// import { jsonRPCHandler } from "./handlers/jsonrpc.handler";
import { optionsRequestHandler } from "./handlers/options.handler";
import { config } from "../config";
import { unlockHandler } from "./handlers/unlock.handler";
import { router } from "./router";
import { fileHandler } from "./handlers/file.handler";

// import { metricsHandler } from "./handlers/metrics.handler";
// import { writeHttpRequestTimer } from "../metrics";

export type RequestHandler = (req: IncomingMessage, res: ServerResponse<IncomingMessage>) => Promise<ServerResponse<IncomingMessage>>;

export type RoutingTable = { [index: string]: RequestHandler };

const routingTable: RoutingTable = {
  // '/metrics': metricsHandler,
  // "/json-rpc": jsonRPCHandler,
  // "/": undefined
};

const server = new http.Server(
  serve(
    corsWrapper(async (req: IncomingMessage, res: ServerResponse<IncomingMessage>) => {
      const requestStartTime = Date.now();

      if (req.method === "OPTIONS") {
        res = await optionsRequestHandler(req, res);
        // writeHttpRequestTimer(req, res, requestStartTime);
        logger.info(`${res.statusCode} ${req.method} ${req.url}`);
        return;
      }

      const handler: RequestHandler | undefined = routingTable[req.url || ""];
      if (handler) {
        logger.debug(`Handling ${req.url} with ${handler.name}`)
        res = await handler(req, res);
      } else {
        res.statusCode = 404;
        send(res, res.statusCode, { error: "Not found" });
        logger.info(`${res.statusCode} ${req.method} ${req.url}`);
      }

      // writeHttpRequestTimer(req, res, requestStartTime);
    })
  )
);

export const startHttpServer = (port: any) => startUnlockServer(port);

export type Handler = (req: Request, pathname: string) => Promise<Response>

export const startUnlockServer = (port: number = config.PORT) => {

  const routes: ["GET"|"POST", RegExp, (req: Request, pathname?: string) => any][] = [
    ["POST", /^\/json-rpc$/, unlockHandler],
    ["GET", /^\/(?:unlock|assets\/\S+)$/, fileHandler],
    ["GET", /^\/\S*$/, () =>  Response.redirect("/unlock", 302)]
  ]

  const unlockServer = Bun.serve({
    async fetch(req){
      const [url, handler] = router(req)

      if(handler){

        const response = await handler(req, url.pathname)

        logger.info(`${response.status} ${req.method} ${url.pathname}`)
        
        return response
        
      }

      logger.info(`404 ${req.method} ${url.pathname}`)
      return new Response("Page not found", {status: 404});

    },
    port: port 
  })

  return unlockServer;
}


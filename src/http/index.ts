import { send, serve } from "@giesf/micro-slim";
import http, { IncomingMessage, ServerResponse } from "http";

import { corsWrapper } from "../cors";
import { logger } from "../logger";
import { jsonRPCHandler } from "./handlers/jsonrpc.handler";
import { optionsRequestHandler } from "./handlers/options.handler";
import { initialConfig } from "../config";
import { unlockJsonRpcHandler } from "./handlers/unlock.jsonrpc.handler";

// import { metricsHandler } from "./handlers/metrics.handler";
// import { writeHttpRequestTimer } from "../metrics";

export type RequestHandler = (req: IncomingMessage, res: ServerResponse<IncomingMessage>) => Promise<ServerResponse<IncomingMessage>>;

export type RoutingTable = { [index: string]: RequestHandler };

const routingTable: RoutingTable = {
  // '/metrics': metricsHandler,
  "/json-rpc": jsonRPCHandler,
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

export const startHttpServer = (port: any) => server.listen(port);


export const startUnlockServer = (port: number) => {

  const unlockServer = Bun.serve({
    async fetch(req){
      const url = new URL(req.url);

      if(url.pathname === '/json-rpc' && req.method === "POST"){
        const response = await unlockJsonRpcHandler(req)
        return new Response(JSON.stringify(response))
      }

      if(url.pathname === '/unlock'){
        return new Response(Bun.file('./src/frontend/unlock.html'))
      }

      if(url.pathname.startsWith("/assets/")){
        return new Response(Bun.file(`./src/frontend${url.pathname}`))
      }

      if(req.method === "GET"){
        logger.info(`Redirecting ${url.pathname} to /unlock`)
        return Response.redirect("/unlock", 302);
      }

      return new Response("Page not found", {status: 404});
    },
    port: initialConfig.PORT 
  })

  return unlockServer;
}


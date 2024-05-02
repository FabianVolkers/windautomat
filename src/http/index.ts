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

export const startHttpServer = (port: any) => startUnlockServer(port);

export type Handler = (req: Request, pathname: string) => Promise<Response>

export const startUnlockServer = (port: number = config.PORT) => {

  const unlockServer = Bun.serve({
    async fetch(req){
      const [url, handler] = router(req)

      if(handler){

        const response = await handler(req, url.pathname)

        logger.info(`${response.status} ${req.method} ${url.pathname}`)
         // writeHttpRequestTimer(req, res, requestStartTime);
        return response
        
      }

      logger.info(`404 ${req.method} ${url.pathname}`)
       // writeHttpRequestTimer(req, res, requestStartTime);
      return new Response("Page not found", {status: 404});

    },
    port: port 
  })

  return unlockServer;
}


import { logger } from "../logger";
import { config } from "../config";
import { router } from "./router";
import type { Machine } from "../modules/machines/machines.schema";
import type { Server } from "bun";

import { writeHttpRequestTimer } from "../metrics";

let headers: [string, string][] = [];
export let socketMachine: Machine;

function setHeaders() {
  headers = [
    ["Access-Control-Allow-Origin", config.CORS_ORIGIN || "*"],
    ["Access-Control-Allow-Methods", "GET, POST, OPTIONS"]
  ];
}

export type Handler = (req: Request, pathname: string, server?: Server) => Promise<Response | undefined>;

export const startHttpServer = async (port: number = config.PORT, unlockServer?: Server) => {
  let serveOptions: any = {
    async fetch(req: Request, server: Server) {
      const requestStartTime = Date.now();
      let response: Response | undefined;
      const [url, handler] = router(req);

      if (handler) {
        response = await handler(req, url.pathname, server);
      } else {
        response = new Response("Page not found", { status: 404 });
      }

      if (!response) return;

      headers.forEach(([name, value]) => response.headers.set(name, value));

      logger.info(`${response.status} ${req.method} ${url.pathname}`);
      writeHttpRequestTimer(req, response, requestStartTime);
      return response;
    },
    port: port
  };

  if (config.BITWARDEN_ACCESS_TOKEN) {
    const { websocketHandler } = await import("./handlers/websocket.handler");
    serveOptions = { websocket: websocketHandler, ...serveOptions };
  }
  setHeaders();
  // const server = Bun.serve(serveOptions);
  let server: Server;
  if (unlockServer) {
    logger.info("Reloading server with full options");
    unlockServer.reload(serveOptions);
    server = unlockServer;
  } else {
    server = Bun.serve(serveOptions);
  }

  return server;
};

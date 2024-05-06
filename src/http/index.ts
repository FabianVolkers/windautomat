import { logger } from "../logger";
import { config } from "../config";
import { router } from "./router";

// import { metricsHandler } from "./handlers/metrics.handler";
// import { writeHttpRequestTimer } from "../metrics";

let headers: [string, string][] = [];

function setHeaders() {
  headers = [
    ["Access-Control-Allow-Origin", config.CORS_ORIGIN || "*"],
    ["Access-Control-Allow-Methods", "GET, POST, OPTIONS"]
  ];
}

export type Handler = (req: Request, pathname: string) => Promise<Response>;

export const startHttpServer = (port: number = config.PORT) => {
  setHeaders();
  const server = Bun.serve({
    async fetch(req) {
      let response: Response;
      const [url, handler] = router(req);

      if (handler) {
        response = await handler(req, url.pathname);

        // writeHttpRequestTimer(req, res, requestStartTime);
      } else {
        response = new Response("Page not found", { status: 404 });
      }

      headers.forEach(([name, value]) => response.headers.set(name, value));

      logger.info(`${response.status} ${req.method} ${url.pathname}`);
      // writeHttpRequestTimer(req, res, requestStartTime);
      return response;
    },
    port: port
  });

  return server;
};

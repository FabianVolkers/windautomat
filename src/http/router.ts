import type { Handler } from ".";
import { config } from "../config";
import { logger } from "../logger";
import { fileHandler } from "./handlers/file.handler";
import { jsxHandler } from "./handlers/jsx.handler";
import { metricsHandler } from "./handlers/metrics.handler";
import { optionsRequestHandler } from "./handlers/options.handler";
import { redirect } from "./handlers/redirect.handler";
import { statusLockedHandler, statusUnlockedHandler } from "./handlers/status.handler";
import { websocketUpgradeHandler } from "./handlers/websocketUpgrade.handler";

type RouterEntry = ["GET" | "POST" | "OPTIONS", RegExp, Handler];

const defaultRoutes: RouterEntry[] = [["OPTIONS", /\/\S*/, optionsRequestHandler]];

let enabledRoutes: RouterEntry[] = [...defaultRoutes];

function registerRoute(route: RouterEntry) {
  const [method, path, handler] = route;
  logger.debug(`Registering ${method} ${path} ${handler.name}`);
  enabledRoutes.push(route);
}

export async function registerRoutes() {
  enabledRoutes = [...defaultRoutes];
  let routes: RouterEntry[];
  if (config.BITWARDEN_ACCESS_TOKEN) {
    const { jsonRPCHandler } = await import("./handlers/jsonrpc.handler");
    routes = [
      ["GET", /\/status/, statusUnlockedHandler],
      ["POST", /\/json-rpc/, jsonRPCHandler],
      ["GET", /^\/pty-socket$/, websocketUpgradeHandler],
      ["GET", /^\/(?:home|update-password)$/, jsxHandler],
      ["GET", /^\/metrics$/, metricsHandler],
      ["GET", /^\/\S*$/, fileHandler]
    ];
  } else {
    const { unlockHandler } = await import("./handlers/unlock.handler");
    const isEncrypted = await Bun.file(config.ENCRYTPED_MASTER_KEY_FILE).exists();
    routes = [
      ["GET", /\/status/, statusLockedHandler],
      ["POST", /\/json-rpc$/, unlockHandler],
      ["GET", /^\/unlock$/, isEncrypted ? jsxHandler : redirect("/lock", 302)],
      ["GET", /^\/(?:lock)$/, jsxHandler],
      ["GET", /^\/(?:assets\/\S+)$/, fileHandler],
      ["GET", /^\/\S*$/, isEncrypted ? redirect("/unlock", 302) : redirect("/lock", 302)]
    ];
  }

  routes?.forEach((route) => registerRoute(route));
}

const newUrl = new URL("http://localhost");
type IURL = typeof newUrl;

export function router(req: Request, routes = enabledRoutes): [IURL, Handler] {
  const url = new URL(req.url);
  const [[, , handler]] = routes.filter(
    ([method, route]) => req.method === method && route.test(url.pathname)
  );
  logger.debug(`Routing ${req.method} ${url.pathname} to ${handler?.name}`);
  return [url, handler];
}

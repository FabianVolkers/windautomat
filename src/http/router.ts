import type { Handler } from ".";
import { logger } from "../logger";

const enabledRoutes: ["GET"|"POST", RegExp, (req: Request, pathname?: string) => any][] = []

export function router(req: Request, routes = enabledRoutes): [URL, Handler] {
    const url = new URL(req.url);
    const [[ , , handler]] =  routes.filter(([method, route, handler]) => (req.method === method && route.test(url.pathname)))
    logger.debug(`Routing ${req.method} ${url.pathname} to ${handler.name}`)
    return [url, handler]
}
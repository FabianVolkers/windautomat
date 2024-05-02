import type { Handler } from ".";
import { config } from "../config";
import { logger } from "../logger";
import { fileHandler } from "./handlers/file.handler";
import { optionsRequestHandler } from "./handlers/options.handler";

type RouterEntry = ["GET"|"POST"|"OPTIONS", RegExp, Handler]

const defaultRoutes: RouterEntry[] = [
["OPTIONS", /\/\S*/, optionsRequestHandler]
]

let enabledRoutes: RouterEntry[] = defaultRoutes

function registerRoute(route: RouterEntry){
    const [method, path, handler] = route
    logger.debug(`Registering ${method} ${path} ${handler.name}`)
    enabledRoutes.push(route)
}

export async function registerRoutes(){
    enabledRoutes = defaultRoutes
    let routes: RouterEntry[] 
    if(config.MASTER_KEY){
        const {jsonRPCHandler} = await import("./handlers/jsonrpc.handler")
        routes = [
            ["POST", /\/json-rpc/, jsonRPCHandler]
        ]

    } else {
        enabledRoutes = defaultRoutes
        const {unlockHandler} = await import("./handlers/unlock.handler")
        routes = [
            ["POST", /\/json-rpc/, unlockHandler],
            ["GET", /^\/(?:unlock|assets\/\S+)$/, fileHandler],
            ["GET", /^\/\S*$/, async () =>  Response.redirect("/unlock", 302)]
        ]
    }

    routes?.forEach(route => registerRoute(route))


}

registerRoutes()

export function router(req: Request, routes = enabledRoutes): [URL, Handler] {
    const url = new URL(req.url);
    const [[ , , handler]] =  routes.filter(([method, route, handler]) => (req.method === method && route.test(url.pathname)))
    logger.debug(`Routing ${req.method} ${url.pathname} to ${handler.name}`)
    return [url, handler]
}
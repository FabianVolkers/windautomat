import type { Server } from "bun";
import { logger } from "../../logger";

export const websocketUpgradeHandler = async (req: Request, pathname: string, server?: Server) => {
  if (!server) throw Error("Cannot handle websocket request without parameter server");
  const serverUpgrade = () => {
    const url = new URL(req.url);
    const deploymentId = url.searchParams.get("deployment");
    if (!deploymentId) return false;
    return server.upgrade(req, {
      data: {
        deploymentId: deploymentId
      }
    });
  };
  if (serverUpgrade()) {
    console.log(req.method);
    logger.debug("Upgraded to websocket");
    return undefined;
  }

  return new Response("Not a websocket request", { status: 404 });
};

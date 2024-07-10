import { lockPage } from "../../frontend/pages/lock";
import { unlockPage } from "../../frontend/pages/unlock";
import { updatePasswordPage } from "../../frontend/pages/updatePassword";
import { isFeatureEnabled } from "../../helpers/featureFlags";
import type { RenderedNode } from "../../jsx/types";
import { logger } from "../../logger";

const pages: { [index: string]: RenderedNode } = {
  "/lock": lockPage,
  "/unlock": unlockPage,
  "/update-password": updatePasswordPage
};

export const jsxHandler = async (req: Request, pathname?: string) => {
  let page;
  if (pathname) {
    page = pages[pathname];
  } else {
    const pathname = new URL(req.url).pathname;
    page = pages[pathname];
  }

  const response = new Response(`<!doctype html>${page}`);

  response.headers.append("Content-Type", "text/html; charset=utf-8");

  return response;
};

export async function registerJsxPages() {
  // if(isFeatureEnabled("frontend")){
  //   const { homePage } = await import("../../frontend/pages/home");

  //   pages["/home"] = homePage;
  // }
  logger.info("Not registering jsx pages");
}

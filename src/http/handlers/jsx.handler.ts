import { homePage } from "../../frontend/pages/home";

export const jsxHandler = async (req: Request, pathname?: string) => {
  const response = new Response(`<!doctype html>${homePage}`);

  response.headers.append("Content-Type", "text/html; charset=utf-8");

  return response;
};

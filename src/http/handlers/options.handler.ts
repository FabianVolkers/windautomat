import { send } from "@giesf/micro-slim";

import type { RequestHandler } from "..";

export const optionsRequestHandler: RequestHandler = async (req, res) => {
  res.statusCode = 200;
  send(res, res.statusCode, "ok!");
  return res;
};

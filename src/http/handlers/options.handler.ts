import type { RequestHandler } from "..";
import { send } from "@giesf/micro-slim";

export const optionsRequestHandler: RequestHandler = async (req, res) => {
  res.statusCode = 200;
  send(res, res.statusCode, "ok!");
  return res;
};

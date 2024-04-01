import { send } from "@giesf/micro-slim";
import type { RequestHandler } from "..";
import { register } from "../../metrics";
import { logger } from "../../logger";

export const metricsHandler: RequestHandler = async (req, res) => {
  res.setHeader("Content-Type", register.contentType);
  res.statusCode = 200;
  send(res, res.statusCode, await register.metrics());
  logger.info(`${res.statusCode} ${req.method} ${req.url}`);
  return res;
};

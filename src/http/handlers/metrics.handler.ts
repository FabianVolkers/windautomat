import { send } from "@giesf/micro-slim";

import type { RequestHandler } from "..";
import { logger } from "../../logger";
import { register } from "../../metrics";

export const metricsHandler: RequestHandler = async (req, res) => {
  res.setHeader("Content-Type", register.contentType);
  res.statusCode = 200;
  send(res, res.statusCode, await register.metrics());
  logger.info(`${res.statusCode} ${req.method} ${req.url}`);
  return res;
};

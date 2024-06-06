import type { Handler } from "..";
import { logger } from "../../logger";
import { register } from "../../metrics";

export const metricsHandler: Handler = async (req) => {
  const response = new Response(await register.metrics(), { status: 200 });
  response.headers.append("Content-Type", register.contentType);
  logger.info(`${response.status} ${req.method} ${req.url}`);
  return response;
};

import { $ } from "bun";
import postgres from "postgres";

import { config } from "../config";
import { logger } from "../logger";

export const sql = postgres(config.POSTGRES_URI, {
  ssl: config.POSTGRES_DISABLE_SSL ? false : { rejectUnauthorized: config.POSTGRES_REJECT_UNAUTHORIZED },
  onnotice: (notice: postgres.Notice) => logger.info(notice.message)
});

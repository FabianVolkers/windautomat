import postgres from "postgres";

import { config } from "../config";
import { logger } from "../logger";

export const sql = postgres(config.POSTGRES_URI, {
  host                 : config.POSTGRES_HOST ? config.POSTGRES_HOST : '',
  port                 : config.POSTGRES_PORT ? config.POSTGRES_PORT : 5432,
  database             : config.POSTGRES_DATABASE ? config.POSTGRES_DATABASE : '', 
  username             : config.POSTGRES_USER ? config.POSTGRES_USER : '',
  password             : config.POSTGRES_PASSWORD ? config.POSTGRES_PASSWORD : '',   
  ssl                  : config.POSTGRES_DISABLE_SSL ? false : { rejectUnauthorized: config.POSTGRES_REJECT_UNAUTHORIZED },
  onnotice: (notice: postgres.Notice) => logger.info(notice.message),
  debug: process.env.LOG_LEVEL == "debug"
});

import postgres from "postgres";

import { config } from "../config";
import { logger } from "../logger";
import type { ValidConfig } from "../config/config.schema";

const conf = config as ValidConfig;

export let sql: postgres.Sql;

if (conf.POSTGRES_URI) {
  sql = postgres(conf.POSTGRES_URI, {
    ssl: conf.POSTGRES_DISABLE_SSL ? false : { rejectUnauthorized: conf.POSTGRES_REJECT_UNAUTHORIZED },
    onnotice: (notice: postgres.Notice) => logger.info(notice.message),
    debug: process.env.LOG_LEVEL == "debug",
    connect_timeout: 20
  });
} else {
  sql = postgres({
    host: conf.POSTGRES_HOST ? conf.POSTGRES_HOST : "",
    port: conf.POSTGRES_PORT ? conf.POSTGRES_PORT : 5432,
    database: conf.POSTGRES_DATABASE ? conf.POSTGRES_DATABASE : "",
    username: conf.POSTGRES_USER ? conf.POSTGRES_USER : "",
    password: conf.POSTGRES_PASSWORD ? conf.POSTGRES_PASSWORD : "",
    ssl: conf.POSTGRES_DISABLE_SSL ? false : { rejectUnauthorized: conf.POSTGRES_REJECT_UNAUTHORIZED },
    onnotice: (notice: postgres.Notice) => logger.info(notice.message),
    debug: process.env.LOG_LEVEL == "debug",
    connect_timeout: 20
  });
}

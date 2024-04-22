import postgres from "postgres";

import { config } from "../config";

export const sql = postgres(config.POSTGRES_URI, {
  ssl: config.POSTGRES_DISABLE_SSL ? false : { rejectUnauthorized: config.POSTGRES_REJECT_UNAUTHORIZED }
});

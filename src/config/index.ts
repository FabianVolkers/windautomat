import * as dotenv from "dotenv";
import * as process from "process";

import { loadConfig } from "./config.loader";
import type { ValidConfig } from "./config.schema";

dotenv.config();
export const config: ValidConfig = await loadConfig(process.env, () => {
  process.exit(1);
});

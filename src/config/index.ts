import * as dotenv from "dotenv";
import * as process from "process";

import { loadConfig } from "./config.loader";
import { fullConfigSchema, initialConfigSchema, type InitialConfig, type ValidConfig } from "./config.schema";

dotenv.config();
export const config: ValidConfig = await loadConfig(process.env, fullConfigSchema, () => {
  process.exit(1);
});


export const initialConfig: InitialConfig = await loadConfig(process.env, initialConfigSchema, () => {
  process.exit(1);
})
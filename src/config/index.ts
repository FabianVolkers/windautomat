import * as dotenv from "dotenv";
import * as process from "process";

import { loadConfig } from "./config.loader";
import { fullConfigSchema, initialConfigSchema, type InitialConfig, type ValidConfig } from "./config.schema";

dotenv.config();

async function loadInitialConfig(): Promise<InitialConfig> {
  return await loadConfig(process.env, initialConfigSchema, () => {
    process.exit(1);
  });
}

async function loadFullConfig(): Promise<ValidConfig> {
  return await loadConfig(process.env, fullConfigSchema, () => {
    process.exit(1);
  });
}

const initialConfig = await loadInitialConfig();

export let config: ValidConfig | InitialConfig = initialConfig;

export const reloadConfig = async () => {
  config = config.MASTER_KEY ? { ...(await loadFullConfig()), ...config } : config;
};

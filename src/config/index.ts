import * as dotenv from "dotenv";
import * as process from "process";

import { loadConfig } from "./config.loader";
import { fullConfigSchema, initialConfigSchema, type InitialConfig, type ValidConfig } from "./config.schema";

let initialConfig: InitialConfig;
export let config: ValidConfig | InitialConfig;

export const reloadConfig = async () => {
  config = config.BITWARDEN_ACCESS_TOKEN ? { ...(await loadFullConfig()), ...config } : config;
};

export async function loadInitialConfig(): Promise<void> {
  initialConfig = await loadConfig<InitialConfig>(process.env, initialConfigSchema, () => {
    process.exit(1);
  });
  console.log("LOADED INITIAL CONFIG");
  config = initialConfig;
  config = initialConfig.BITWARDEN_ACCESS_TOKEN
    ? { ...(await loadFullConfig()), ...initialConfig }
    : initialConfig;
}

async function loadFullConfig(): Promise<ValidConfig> {
  return await loadConfig<ValidConfig>(process.env, fullConfigSchema, () => {
    process.exit(1);
  });
}

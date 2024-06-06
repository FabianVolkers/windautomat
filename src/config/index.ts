import * as dotenv from "dotenv";
import * as process from "process";

import { loadConfig } from "./config.loader";
import { fullConfigSchema, initialConfigSchema, type InitialConfig, type ValidConfig } from "./config.schema";
import { logger } from "../logger";

let initialConfig: InitialConfig;
export let config: ValidConfig | InitialConfig;

export const reloadConfig = async (overrideConfig?: Partial<ValidConfig>) => {
  logger.debug(
    `Reloading config${overrideConfig ? ` with overrides ${JSON.stringify(overrideConfig)}` : ""}`
  );

  config =
    config.BITWARDEN_ACCESS_TOKEN || overrideConfig?.BITWARDEN_ACCESS_TOKEN
      ? { ...(await loadFullConfig()), ...config }
      : config;

  config = { ...config, ...overrideConfig };
};

export async function loadInitialConfig(): Promise<void> {
  initialConfig = (await loadConfig(process.env, initialConfigSchema, () => {
    process.exit(1);
  })) as InitialConfig;
  config = initialConfig;
  config = initialConfig.BITWARDEN_ACCESS_TOKEN
    ? { ...(await loadFullConfig()), ...initialConfig }
    : initialConfig;
}

async function loadFullConfig(): Promise<ValidConfig> {
  return (await loadConfig(process.env, fullConfigSchema, () => {
    process.exit(1);
  })) as ValidConfig;
}

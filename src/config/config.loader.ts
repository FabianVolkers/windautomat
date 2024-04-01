import { logger } from "../logger";
import { type ValidConfig, configSchema } from "./config.schema";

export const loadConfig = (env: any, onError?: (err: any) => void): ValidConfig => {
  const keys = Object.keys(configSchema.shape);
  const loadedConfig: { [index: string]: any } = {};
  for (const key of keys) {
    loadedConfig[key] = env[key];
  }

  logger.info("Validating ENV...");
  try {
    const parsedConfig: ValidConfig = configSchema.parse(loadedConfig);
    logger.info("Validated ENV ✓");
    for (const [key, val] of Object.entries(parsedConfig)) {
      logger.debug(`${key}: ${val}`);
    }
    return parsedConfig;
  } catch (err: any) {
    logger.error(err, "Invalid Configuration");
    onError && onError(err);
    throw Error("Invalid Config");
  }
};

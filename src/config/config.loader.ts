
import { getSecret } from "../bitwarden";
import { logger } from "../logger";
import { type ValidConfig, configSchema, secrets } from "./config.schema";

export const loadConfig = async (env: any, onError?: (err: any) => void): Promise<ValidConfig> => {
  
  const bitwardenSecretKey = "__BITWARDEN_SECRET_ID"

  const keys = Object.keys(configSchema.shape);
  const loadedConfig: { [index: string]: any } = {};
  for (const key of keys) {
    
    if(secrets.find((el) => el === key) !== undefined){
      loadedConfig[key] = env[`${key}${bitwardenSecretKey}`];
    } else {
      loadedConfig[key] = env[key];
    }
  }

  logger.info("Retrieving secrets from Bitwarden")
  for (const key of keys) {
    if(key.endsWith(bitwardenSecretKey)){
      loadedConfig[key.replace(bitwardenSecretKey, "")] = await getSecret(loadedConfig[key]);
      delete loadedConfig[key]
    }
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

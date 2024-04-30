import { getSecret } from "../bitwarden";
import { logger } from "../logger";
import { initialConfigSchema, secrets } from "./config.schema";

export const loadConfig = async <ConfigSchema extends Object>(env: any, configSchema: any, onError?: (err: any) => void): Promise<ConfigSchema> => {
  if(typeof configSchema === typeof initialConfigSchema){
    logger.info("Loading initital config")
  } else {
    logger.info("Loading full config")
  }
  const bitwardenSecretKey = "__BITWARDEN_SECRET_ID";

  const keys = Object.keys(configSchema.shape);
  const loadedConfig: { [index: string]: any } = {};

    for (const key of keys) {
      if (secrets.find((el) => el === key) !== undefined && `${key}${bitwardenSecretKey}` in env) {
        logger.debug(`Loading secret ${key}${bitwardenSecretKey} from Bitwarden`);
        const secret = await getSecret(env[`${key}${bitwardenSecretKey}`]);
        loadedConfig[key] = secret;
      } else {
        loadedConfig[key] = env[key];
      }
    }

  
  logger.info("Validating ENV...");
  try {
    const parsedConfig: ConfigSchema = configSchema.parse(loadedConfig);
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

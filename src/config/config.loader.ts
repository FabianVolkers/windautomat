import { logger } from "../logger";
import { fullConfigSchema, initialConfigSchema, secrets } from "./config.schema";

export const loadConfig = async <ConfigSchema extends Object>(
  env: any,
  configSchema: typeof initialConfigSchema | typeof fullConfigSchema,
  onError?: (err: any) => void
): Promise<ConfigSchema> => {
  console.log(Object.keys(configSchema.shape));
  if (configSchema === initialConfigSchema) {
    logger.info("Loading initital config");
  } else {
    logger.info("Loading full config");
  }
  const bitwardenSecretKey = "__BITWARDEN_SECRET_ID";

  const keys = Object.keys(configSchema.shape);
  const loadedConfig: { [index: string]: any } = {};

  keys.forEach((key) => (loadedConfig[key] = env[key]));

  async function loadSecretsFromBitwarden() {
    if (configSchema === fullConfigSchema) {
      const { getSecret, login } = await import("../bitwarden");

      await login();

      for await (const key of Object.keys(loadedConfig)) {
        if (secrets.find((el) => el === key) !== undefined && `${key}${bitwardenSecretKey}` in env) {
          const secretId = env[`${key}${bitwardenSecretKey}`];
          console.log(secretId);
          logger.debug(`Loading secret ${key}${bitwardenSecretKey} from Bitwarden`);
          const secret = await getSecret(secretId);
          if (secret) {
            loadedConfig[key] = secret;
          } else {
            delete loadedConfig[key];
          }
          // console.log(key, secret);
        }
      }
      // Object.keys(loadedConfig).forEach(async (key: string) => {

      // });
    }
  }

  await loadSecretsFromBitwarden();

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

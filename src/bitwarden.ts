import { BitwardenClient, DeviceType, LogLevel } from "@bitwarden/sdk-napi";
import type { ClientSettings } from "@bitwarden/sdk-napi";
import { isFeatureEnabled } from "./helpers/featureFlags";
import { config } from "./config";
import { logger } from "./logger";

const featureName = "bitwarden";

// Optional settings
const settings: ClientSettings = {
  apiUrl: "https://api.bitwarden.com",
  identityUrl: "https://identity.bitwarden.com",
  userAgent: "Bitwarden SDK",
  deviceType: DeviceType.SDK
};

const accessToken = config.BITWARDEN_ACCESS_TOKEN as string;

const levels = {
  trace: 0,
  debug: 1,
  info: 2,
  warn: 3,
  error: 4
};

const level = process.env.LOG_LEVEL?.toLowerCase() as
  | "trace"
  | "debug"
  | "info"
  | "warn"
  | "error"
  | undefined;

const client = new BitwardenClient(settings, level ? levels[level] : 2);

// List secrets
//const secrets = await client.secrets().list(process.env.BITWARDEN_ORGANISATION_ID as string);
//console.log(secrets.data)

// Get a specific secret
// const secret = await client.secrets().get("2bf2e208-6e4c-4439-a960-b131014f228a");
// console.log(secret.data)

export async function login() {
  if (isFeatureEnabled(featureName)) {
    // Authenticating using a service accounts access token
    logger.debug("Logging in to bitwarden with access token");
    const result = await client.loginWithAccessToken(accessToken);

    if (!result.success) {
      throw Error("Authentication failed");
    } else {
      logger.debug("Successfully logged in to bitwarden using access token");
    }
  }
}

// export const updateSecret = async(secretId: string, secretValue: string) => {
//   return await client.secrets().update(secretId, secretValue)
// }

// export const createSecret =

export const getSecret = async (secretId: string) => {
  let secretValue;
  if (isFeatureEnabled(featureName)) {
    logger.debug(`Getting secret ${secretId} from bitwarden`);
    const response = await client.secrets().get(secretId);
    if (!response.success) {
      logger.debug("Error getting secret from bitwarden");
      logger.debug(response.errorMessage);
      return;
    }

    secretValue = response.data?.value;
  } else {
    logger.debug(`Getting secret ${secretId} from env`);
    secretValue = Bun.env[secretId];
  }

  if (!secretValue) {
    logger.error(`No value found for secretId ${secretId}`);
  }

  return secretValue;
};

// export const listSecrets = async (organisationId: string) => {
//   // List secrets
// const secrets = await client.secrets().list(organisationId);
// }

export async function resolveSecrets(dbo: { [index: string]: string }) {
  const DB_SECRET_IDENTIFIER = "__bitwarden_secret_id";
  const bwSecrets = Object.entries(dbo).filter(([k]) => k.endsWith(DB_SECRET_IDENTIFIER));

  for (const [key, value] of bwSecrets) {
    const secret = await getSecret(value);
    if (secret) {
      dbo[key.replace(DB_SECRET_IDENTIFIER, "")] = secret;
      delete dbo[key];
    } else {
      logger.error(`Unable to find secret ${key} ${value}`);
    }
  }

  return dbo;
}

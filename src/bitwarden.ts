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

const client = new BitwardenClient(settings);

// List secrets
//const secrets = await client.secrets().list(process.env.BITWARDEN_ORGANISATION_ID as string);
//console.log(secrets.data)

// Get a specific secret
// const secret = await client.secrets().get("2bf2e208-6e4c-4439-a960-b131014f228a");
// console.log(secret.data)

async function main() {
  if (isFeatureEnabled(featureName)) {
    // Authenticating using a service accounts access token
    logger.debug("Logging in to bitwarden with access token");
    const result = await client.loginWithAccessToken(accessToken);

    if (!result.success) {
      throw Error("Authentication failed");
    }
  }
}

main();
// export const updateSecret = async(secretId: string, secretValue: string) => {
//   return await client.secrets().update(secretId, secretValue)
// }

// export const createSecret =

export const getSecret = async (secretId: string) => {
  if (isFeatureEnabled(featureName)) {
    logger.debug(`Getting secret ${secretId} from bitwarden`);
    const response = await client.secrets().get(secretId);

    if (!response.success) {
      logger.debug(response.errorMessage, "Error getting secret from bitwarden");
      return;
    }

    return response.data?.value;
  }
  logger.debug(`Getting secret ${secretId} from env`);
  return Bun.env[secretId];
};

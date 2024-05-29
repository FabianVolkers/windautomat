import { logger } from "../logger";

const defaultFeatureMap = {
  BITWARDEN: true,
  MATRIX: true,
  EXPERIMENTAL: false
};

const featureFlagPrefix = "MOD_";
const enabledFeaturePrefix = featureFlagPrefix + "ENABLE_";
const disabledFeaturePrefix = featureFlagPrefix + "DISABLE_";
const truishValue = "YES";

function envToFeatureOverrideMap(env: NodeJS.ProcessEnv) {
  const envEntries = Object.entries(env);

  const enabledFeatureEntries = envEntries
    .filter(([key, value]) => key.startsWith(enabledFeaturePrefix))
    .map(([key, value]) => [key.substring(enabledFeaturePrefix.length), value == truishValue]);
  const disabledFeatureEntries = envEntries
    .filter(([key, value]) => key.startsWith(disabledFeaturePrefix))
    .map(([key, value]) => [key.substring(disabledFeaturePrefix.length), value != truishValue]);

  const enabledFeatureMap = Object.fromEntries(enabledFeatureEntries);
  const disabledFeatureMap = Object.fromEntries(disabledFeatureEntries);

  return { ...defaultFeatureMap, ...enabledFeatureMap, ...disabledFeatureMap };
}

let featureOverrideMap = envToFeatureOverrideMap(Bun.env);

export function setFeatureFlags(overrides?: { [index: string]: string }) {
  logger.debug(`Setting feature flags${overrides ? ` with overrides ${JSON.stringify(overrides)}` : ""}`);
  featureOverrideMap = envToFeatureOverrideMap({ ...Bun.env, ...overrides });
}

export function isFeatureEnabled(featureKey: string) {
  const featureKeyUppercase = featureKey.toUpperCase();

  return featureOverrideMap[featureKeyUppercase] || false;
}

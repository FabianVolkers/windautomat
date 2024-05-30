import { afterAll, beforeAll } from "bun:test";
import { setLogger } from "../logger";
import { loadInitialConfig, reloadConfig } from "../config";
import { setFeatureFlags } from "../helpers/featureFlags";

beforeAll(async () => {
  setLogger("test");
  setFeatureFlags({
    MOD_DISABLE_BITWARDEN: "YES"
  });
  await loadInitialConfig();
  await reloadConfig({
    BITWARDEN_ACCESS_TOKEN: "supersecret",
    POSTGRES_USER: "windautomat",
    POSTGRES_DATABASE: "windautomat",
    POSTGRES_PASSWORD: "windautomat"
  });
});

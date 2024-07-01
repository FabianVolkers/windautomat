import { afterAll, beforeAll } from "bun:test";
import { setLogger } from "../src/logger";
import { loadInitialConfig, reloadConfig } from "../src/config";
import { setFeatureFlags } from "../src/helpers/featureFlags";

beforeAll(async () => {
  setLogger("test");
  setFeatureFlags({
    MOD_DISABLE_BITWARDEN: "YES"
  });
  await loadInitialConfig();
  await reloadConfig();
});

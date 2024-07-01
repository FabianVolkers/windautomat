import { afterAll, beforeAll } from "bun:test";
import { setLogger } from "../src/logger";
import { loadInitialConfig, reloadConfig } from "../src/config";
import { setFeatureFlags } from "../src/helpers/featureFlags";

beforeAll(async () => {
  console.log(Bun.env.NODE_ENV);
  setLogger("test");
  setFeatureFlags({
    MOD_DISABLE_BITWARDEN: "YES"
  });
  await loadInitialConfig();
  await reloadConfig({
    BITWARDEN_ACCESS_TOKEN: "supersecret"
    // POSTGRES_USER: Bun.env.WINDAUTOMAT_TEST_POSTGRES_USER,
    // POSTGRES_DATABASE: Bun.env.WINDAUTOMAT_TEST_POSTGRES_DATABASE,
    // POSTGRES_PASSWORD: Bun.env.WINDAUTOMAT_TEST_POSTGRES_PASSWORD
  });
});

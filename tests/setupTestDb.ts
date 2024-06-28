import { $ } from "bun";
import { beforeAll } from "bun:test";

beforeAll(async () => {
  const envVarPrefix = "WINDAUTOMAT_TEST_";
  const configVars = Object.entries(Bun.env)
    .filter(([k, v]) => k.startsWith(envVarPrefix))
    .map(([k, v]) => `export ${k.replace(envVarPrefix, "")}=${v};`)
    .join(" ");

  await $`${{ raw: configVars }} bash scripts/setup_test_db.sh`;

  const migrate = (await import("../src/db/db.logic")).migrate;

  await migrate("up");
});

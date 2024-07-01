import { $ } from "bun";
import { afterAll, beforeAll } from "bun:test";
import { config } from "../src/config";
import type { ValidConfig } from "../src/config/config.schema";

beforeAll(async () => {
  const envVarPrefix = "WINDAUTOMAT_TEST_";
  const configVars = Object.entries(Bun.env)
    .filter(([k, v]) => k.startsWith(envVarPrefix))
    .map(([k, v]) => `export ${k.replace(envVarPrefix, "")}=${v};`)
    .join(" ");

  await $`${{ raw: configVars }} bash scripts/setup_test_db.sh`;

  const migrate = (await import("../src/db/db.logic")).migrate;

  await migrate("up");

  await $`psql ${(config as ValidConfig).POSTGRES_DATABASE} < ./tests/testDbSeed.sql`;
});

afterAll(async () => {
  const { sql } = await import("../src/db/sql");

  await sql.end();

  await $`dropdb -f ${(config as ValidConfig).POSTGRES_DATABASE}`;
});

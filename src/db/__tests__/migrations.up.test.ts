import { test, expect, afterEach, beforeEach, beforeAll } from "bun:test";
import { loadInitialConfig, reloadConfig } from "../../config";
import type { MigrationDirection } from "../migrations";

import type postgres from "postgres";
import { logger, setLogger } from "../../logger";

const migrations: [number, number][] = [
  [0, 1]
  // [2, 2]
  // [1, 3],
  // [1, 4],
  // [1, 5],
];

let sql: postgres.Sql;
let migrate: (direction: MigrationDirection, startMigration?: number, endMigration?: number) => Promise<void>;
let drop: (force: boolean) => Promise<void>;
let upVersions: (() => Promise<void>)[];

beforeAll(async () => {
  setLogger("test");
  await loadInitialConfig();
  console.log("Unlocking...");
  await reloadConfig();
  sql = (await import("../sql")).sql;
  migrate = (await import("../db.logic")).migrate;
  drop = (await import("../db.logic")).drop;
  upVersions = (await import("../migrations/versions")).upVersions;
});

afterEach(async () => {
  // drop all tables in db
  await drop(true);
});

test.each(migrations)("migration", async (start, end) => {
  // perform migration (1 until start-1)
  if (start - 1 > 0) {
    logger.info(`Rolling migrations until ${start - 1}`);
    await migrate("up", 1, start - 1);
  }
  // insert data start-1
  if (start > 0) {
    logger.info(`Inserting start data ${(start - 1).toString().padStart(4, "0")}_data.sql`);
    await sql.file(`${__dirname}/data/migration_${(start - 1).toString().padStart(4, "0")}_data.sql`);
  }

  // perform migration start + 1 until end
  logger.info(`Performing migrations from ${start} to ${end}`);
  await migrate("up", start, end);

  // insert test data
  logger.info(`Inserting test data at migration ${end}`);
  await sql.file(`${__dirname}/data/migration_${end.toString().padStart(4, "0")}_data.sql`);

  //expect not to throw
});

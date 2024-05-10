import { test, expect, afterEach, beforeEach, beforeAll } from "bun:test";
import { type Sql } from "postgres";
import { loadInitialConfig, reloadConfig } from "../../config";
import type { MigrationDirection } from "../migrations";

const migrations: [number, number][] = [
  // [2, 2]
  // [1, 3],
  // [1, 4],
  // [1, 5],
];

let sql: Sql;
let migrate: (direction: MigrationDirection, startMigration?: number, endMigration?: number) => Promise<void>;
let performMigration: (direction: MigrationDirection, n: number) => Promise<void>;

beforeAll(async () => {
  await loadInitialConfig();
  console.log("Unlocking...");
  await reloadConfig();
  sql = (await import("../sql")).sql;
  migrate = (await import("../migrations")).migrate;
  performMigration = (await import("../migrations")).performMigration;
});

beforeEach(async () => {
  console.log("Performing first migration");
  await performMigration("up", 1);
});

afterEach(async () => {
  // drop all tables in db
  console.log("Dropping all tables");
  const tableNames = await sql`
    SELECT
      tablename
    FROM
      pg_tables
    WHERE
      schemaname = 'windautomat';
  `;

  console.log(tableNames);

  for (const table of tableNames) {
    console.log(`Dropping table windautomat.${table.tablename}`);
    await sql`DROP TABLE IF EXISTS windautomat.${sql(table.tablename)} CASCADE;`;
  }
});

test("initial migration", async () => {
  await sql.file(`${__dirname}/data/migration_0001_data.sql`);
});

test.each(migrations)("migration", async (start, end) => {
  // perform migration (1 until start-1)
  if (start - 1 > 1) {
    console.log(`Rolling migrations until ${start - 1}`);
    await migrate("up", 1, start - 1);
  }
  // insert data start-1
  console.log(`Inserting start data ${(start - 1).toString().padStart(4, "0")}_data.sql`);
  await sql.file(`${__dirname}/data/migration_${(start - 1).toString().padStart(4, "0")}_data.sql`);

  // perform migration start + 1 until end
  console.log(`Performing migrations from ${start} to ${end}`);
  await migrate("up", start, end);

  // insert test data
  console.log(`Inserting test data at migration ${end}`);
  await sql.file(`${__dirname}/data/migration_${end.toString().padStart(4, "0")}_data.sql`);

  //expect not to throw
});

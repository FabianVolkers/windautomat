import { logger } from "../logger";
import { performMigration, type MigrationDirection } from "./migrations";
import { downVersions, upVersions } from "./migrations/versions";
import { sql } from "./sql";
// @ts-ignore
import migration_functions from "./migrations/utils/migration_functions.sql" with { type: "file" };

export async function drop(force = false) {
  if (!force) {
    process.stdout.write("Are you sure you want to drop all tables? [y/N]");

    for await (const line of console) {
      if (line.toLowerCase() === "y") {
        break;
      } else if (line.toLowerCase() === "n") {
        logger.info("Aborting db drop");
        process.exit();
      } else {
        process.stdout.write("Please answer wtih y or n");
      }
    }
  }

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

  for (const table of tableNames) {
    console.log(`Dropping table windautomat.${table.tablename}`);
    await sql`DROP TABLE IF EXISTS windautomat.${sql(table.tablename)} CASCADE;`;
  }

  process.exit();
}

export async function migrate(
  direction: MigrationDirection,
  startMigration: number = 1,
  endMigration: number = -1
) {
  const versions = direction === "up" ? upVersions : downVersions;
  const nMigrationsAvaible = versions.length;

  await sql.file(migration_functions);

  if (direction === "up") {
    const lastMigration = endMigration !== -1 ? endMigration : nMigrationsAvaible;
    for (let i = startMigration; i <= lastMigration; i++) {
      await performMigration(direction, i);
      logger.info(`Successfully performed migration ${i}, ${direction}`);
    }
  } else {
    const lastMigration = endMigration !== -1 ? endMigration : 1;
    for (let i = startMigration; i >= lastMigration; i--) {
      await performMigration(direction, i);
      logger.info(`Successfully performed migration ${i}, ${direction}`);
    }
  }

  logger.info("Successfully applied migrations");
}

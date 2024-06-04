import { logger } from "../logger";
import { downVersions, upVersions } from "./migrations/versions";
import { sql } from "./sql";
import { utils } from "./migrations/utils";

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
  logger.info("Dropping all tables");
  const tableNames = await sql`
    SELECT
      tablename
    FROM
      pg_tables
    WHERE
      schemaname = 'windautomat';
  `;

  for (const table of tableNames) {
    logger.info(`Dropping table windautomat.${table.tablename}`);
    await sql`DROP TABLE IF EXISTS windautomat.${sql(table.tablename)} CASCADE;`;
  }
}

export type MigrationDirection = "up" | "down";

export async function migrate(
  direction: MigrationDirection,
  startMigration?: number,
  endMigration: number = -1
) {
  const versions = direction === "up" ? upVersions : downVersions;
  const nMigrationsAvaible = versions.length;

  const currentMigration = await getCurrentMigration();

  // TODO: decide if this is necessary or if manually overriding automatic detection is a good thing.
  // if(startMigration && startMigration < currentMigration){
  //   logger.error(`Passed start migration (${startMigration}) older than current migration (${currentMigration}) for this database, aborting`)
  //   return
  // }

  // if(startMigration && startMigration > currentMigration){
  //   logger.error(`Passed start migration (${startMigration}) is too new for this database (${currentMigration})`)
  //   return
  // }

  if (!startMigration) startMigration = currentMigration + 1;

  await utils.migration_functions();

  if (direction === "up") {
    const lastMigration = endMigration !== -1 ? endMigration : nMigrationsAvaible;
    if (lastMigration === startMigration) {
      logger.info("Already applied latest available migration");
      return;
    }
    for (let i = startMigration; i < lastMigration; i++) {
      const migration = versions[i];
      await migration();
      logger.info(`Successfully performed migration ${i.toString().padStart(4, "0")}_${direction}`);
    }
  } else {
    const lastMigration = endMigration !== -1 ? endMigration : 1;
    for (let i = startMigration; i >= lastMigration; i--) {
      await versions[i - 1]();
      logger.info(`Successfully performed migration ${i.toString().padStart(4, "0")}_${direction}`);
    }
  }

  logger.info("Successfully applied migrations");
}

export async function getCurrentMigration(services = { sql }) {
  const { sql } = services;

  const [migrationsTable] = await sql`
    SELECT
      *
    FROM
      INFORMATION_SCHEMA.TABLES
    WHERE
      TABLE_SCHEMA = 'windautomat'
      AND TABLE_NAME = 'migrations';
  `;

  if (!migrationsTable) {
    return -1;
  }

  const [currentMigration] = await sql<{ id: number }[]>`
    SELECT
      id
    FROM
      windautomat.migrations
    ORDER BY
      ID DESC
    LIMIT
      1;
  `;

  return currentMigration.id;
}

import { $ } from "bun";
import postgres from "postgres";

import { config } from "../config";
import { logger } from "../logger";

export const sql = postgres(config.POSTGRES_URI, {
  ssl: config.POSTGRES_DISABLE_SSL ? false : { rejectUnauthorized: config.POSTGRES_REJECT_UNAUTHORIZED },
  onnotice: (notice: postgres.Notice) => logger.info(notice.message)
});

export type MigrationDirection = "up" | "down";

async function filterMigrationDirection(direction: MigrationDirection) {
  const migrations = [];

  for await (const line of $`ls -l ${__dirname}/migrations`.lines()) {
    if (line.endsWith(`${direction}.sql`)) {
      migrations.push(line);
    }
  }

  return migrations;
}

function filterMigrationStart(migrations: string[], direction: MigrationDirection, startMigration: number) {
  let firstMigration = `migration_${startMigration.toString().padStart(4, "0")}_${direction}.sql`;

  let i = 0;
  while (migrations[i] != firstMigration) {
    i++;
  }

  return migrations.slice(i);
}

export const performMigration = async (direction: MigrationDirection, startMigration: number = 1) => {
  let migrations = await filterMigrationDirection(direction);

  migrations.sort();
  if (direction === "down") migrations.reverse();

  migrations = filterMigrationStart(migrations, direction, startMigration);

  logger.debug(`Migrations to perform: ${migrations}`);

  try {
    for (const migration of migrations) {
      const migrationPath = `${__dirname}/migrations/${migration}`;

      await sql.file(migrationPath);
    }
    logger.info(`Successfully performed ${migrations.length} migration${migrations.length != 1 ? "s" : ""}`);
  } catch (err) {
    logger.error(err);
  }
};

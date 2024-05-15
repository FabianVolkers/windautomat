import { $ } from "bun";
import { logger } from "../../logger";
import { sql } from "../sql";

const migrationsDir = `${__dirname}/versions`;

export type MigrationDirection = "up" | "down";

function getMigrationFilenpath(direction: MigrationDirection, migrationNumber: number) {
  return `${migrationsDir}/migration_${migrationNumber.toString().padStart(4, "0")}_${direction}.sql`;
}

export async function filterMigrationDirection(direction: MigrationDirection) {
  const migrations = [];
  for await (const line of $`ls -l ${migrationsDir}`.lines()) {
    if (line.endsWith(`${direction}.sql`)) {
      migrations.push(line);
    }
  }

  return migrations;
}

export async function performMigration(direction: MigrationDirection, n: number) {
  const migrationPath = getMigrationFilenpath(direction, n);
  try {
    logger.info(`Performing migration ${n} ${direction}`);
    logger.debug(`Migration Path: ${migrationPath}`);
    const res = await sql.file(migrationPath);
    logger.debug(res);
  } catch (err) {
    logger.error(err, `Error performing migration ${n} ${direction}`);
    process.exit(1);
  }
}

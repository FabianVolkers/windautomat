import { $ } from "bun";
import { logger } from "../../logger";
import { sql } from "../sql";
import { upVersions, downVersions } from "./versions";

const migrationsDir = `${__dirname}/versions`;

export type MigrationDirection = "up" | "down";

/**
 * Get the filepath of the specified migration
 * @param direction
 * @param migrationNumber
 * @returns filepath
 */
function getMigrationFilenpath(direction: MigrationDirection, migrationNumber: number) {
  return `${migrationsDir}/migration_${migrationNumber.toString().padStart(4, "0")}_${direction}.sql`;
}

/**
 * Get all migrations for the specified direction
 * @param direction
 * @returns
 */
export async function filterMigrationDirection(direction: MigrationDirection) {
  const migrations = [];
  for await (const line of $`ls -l ${migrationsDir}`.lines()) {
    if (line.endsWith(`${direction}.sql`)) {
      migrations.push(line);
    }
  }

  return migrations;
}

/**
 * Apply a single migration
 * @param direction migration direction
 * @param n migration number
 */
export async function performMigration(direction: MigrationDirection, n: number) {
  // const migrationPath = getMigrationFilenpath(direction, n);
  const versions = direction === "up" ? upVersions : downVersions;
  const migrationPath = versions[n - 1];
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

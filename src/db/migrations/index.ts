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

function filterMigrationStart(migrations: string[], direction: MigrationDirection, startMigration: number) {
  let firstMigration = `migration_${startMigration.toString().padStart(4, "0")}_${direction}.sql`;

  let i = 0;
  while (migrations[i] != firstMigration) {
    i++;
  }

  return migrations.slice(i);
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

// export async function migrate(
//   direction: MigrationDirection,
//   startMigration: number = 1,
//   endMigration: number = -1
// ) {
//   const nMigrationsAvaible = (await filterMigrationDirection(direction)).length;

//   await sql.file(`${__dirname}/migration_functions.sql`);

//   if (direction === "up") {
//     const lastMigration = endMigration !== -1 ? endMigration : nMigrationsAvaible;
//     for (let i = startMigration; i <= lastMigration; i++) {
//       await performMigration(direction, i);
//       logger.info(`Successfully performed migration ${i}, ${direction}`);
//     }
//   } else {
//     const lastMigration = endMigration !== -1 ? endMigration : 1;
//     for (let i = startMigration; i >= lastMigration; i--) {
//       await performMigration(direction, i);
//       logger.info(`Successfully performed migration ${i}, ${direction}`);
//     }
//   }

//   logger.info("Successfully applied migrations");

//   // let migrations = await filterMigrationDirection(direction);

//   // migrations.sort();
//   // if (direction === "down") migrations.reverse();

//   // migrations = filterMigrationStart(migrations, direction, startMigration);

//   // logger.debug(`Migrations to perform: ${migrations}`);

//   // try {
//   //     for (const migration of migrations) {
//   //         const migrationPath = `${__dirname}/${migrationsDir}/${migration}`;

//   //         await sql.file(migrationPath);
//   //     }
//   //     logger.info(`Successfully performed ${migrations.length} migration${migrations.length != 1 ? "s" : ""}`);
//   // } catch (err) {
//   //     logger.error(err);
//   //     return;
//   // }
// }

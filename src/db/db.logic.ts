import { logger } from "../logger";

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

  const { sql } = await import("./sql");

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

import { parseArgs } from "util";
import { loadInitialConfig, reloadConfig } from "../config";

const { values, positionals } = parseArgs({
  args: Bun.argv,
  options: {
    start: {
      type: "string"
    },
    end: {
      type: "string"
    }
  },
  strict: true,
  allowPositionals: true
});

const { start, end } = values;

await loadInitialConfig();
await reloadConfig();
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

console.log(tableNames);

for (const table of tableNames) {
  console.log(`Dropping table windautomat.${table.tablename}`);
  await sql`DROP TABLE IF EXISTS windautomat.${sql(table.tablename)} CASCADE;`;
}

process.exit();

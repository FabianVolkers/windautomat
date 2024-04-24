import { parseArgs } from "util";

import { type MigrationDirection, performMigration } from "./migrations";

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

const direction = positionals[2];

await performMigration(direction as MigrationDirection, start !== undefined ? parseInt(start) : 1);

process.exit();
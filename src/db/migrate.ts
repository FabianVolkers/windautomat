import { parseArgs } from "util";
import { performMigration, type MigrationDirection } from "./sql";

const { values, positionals } = parseArgs({
    args: Bun.argv,
    options: {
      start: {
        type: 'string',
      },
      end: {
        type: 'string',
      },
    },
    strict: true,
    allowPositionals: true,
  });

console.log(values, positionals)

const {start, end} = values

const direction = positionals[2];

await performMigration(direction as MigrationDirection, start !== undefined ? parseInt(start) : 1)

import { parseArgs } from "util";

import { type MigrationDirection, migrate } from "./migrations";

async function main() {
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

  await migrate(
    direction as MigrationDirection,
    start !== undefined ? parseInt(start) : 1,
    end !== undefined ? parseInt(end) : -1
  );

  process.exit();
}

main();

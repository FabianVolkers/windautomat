import * as db from "./db.logic";
import { parseArgs } from "util";

async function migrate() {
  const { values } = parseArgs({
    args: Bun.argv,
    options: {
      start: {
        type: "string"
      },
      end: {
        type: "string"
      },
      direction: {
        type: "string",
        default: "up"
      }
    },
    strict: true,
    allowPositionals: true
  });

  const { direction, start, end } = values;

  let startParam = start ? parseInt(start) : undefined;
  let endParam = end ? parseInt(end) : undefined;

  await db.migrate(direction as db.MigrationDirection, startParam, endParam);
}

async function drop() {
  const { values } = parseArgs({
    args: Bun.argv,
    options: {
      force: {
        type: "boolean",
        default: false
      }
    },
    strict: true,
    allowPositionals: true
  });

  await db.drop(values.force);
}

export const dbMethods = {
  migrate,
  init: (options: any) => console.log("init"),
  drop
};

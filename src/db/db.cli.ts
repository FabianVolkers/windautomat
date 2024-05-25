import * as db from "./db.logic";
import { parseArgs } from "util";

async function migrate() {
  const { values } = parseArgs({
    args: Bun.argv,
    options: {
      start: {
        type: "string",
        default: "0"
      },
      end: {
        type: "string",
        default: "-1"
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

  await db.migrate(direction as db.MigrationDirection, parseInt(start as string), parseInt(end as string));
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

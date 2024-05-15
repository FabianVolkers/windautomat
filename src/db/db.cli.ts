import type { ParseArgsConfig } from "util";
import * as db from "./db.logic";
import { parseArgs } from "util";
import type { MigrationDirection } from "./migrations";

export const dbCliOptions: ParseArgsConfig["options"] = {
  force: {
    type: "boolean",
    default: false
  }
};

function migrate() {
  const { values, positionals } = parseArgs({
    args: Bun.argv,
    options: {
      start: {
        type: "string",
        default: "1"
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

  db.migrate(direction as MigrationDirection, parseInt(start as string), parseInt(end as string));
}

export const dbMethods = {
  migrate,
  init: (options: any) => console.log("init"),
  drop: (options: any) => {
    db.drop(options.force);
  }
};

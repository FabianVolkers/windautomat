import type { ParseArgsConfig } from "util";
import { drop, migrate } from "./db.logic";

export const dbCliOptions: ParseArgsConfig["options"] = {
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
  },
  force: {
    type: "boolean",
    default: false
  }
};

export const dbMethods = {
  migrate: (options: any) => {
    migrate(options.direction, parseInt(options.start), parseInt(options.end));
  },
  init: (options: any) => console.log("init"),
  drop: (options: any) => {
    drop(options.force);
  }
};

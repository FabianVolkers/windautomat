import type { ParseArgsConfig } from "util";
import { drop } from "./db.logic";

export const dbCliOptions: ParseArgsConfig["options"] = {
  start: {
    type: "string"
  },
  end: {
    type: "string"
  }
};

export const dbMethods = {
  migrate: () => console.log("migrate"),
  init: () => console.log("init"),
  drop: drop
};

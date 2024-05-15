import type { ParseArgsConfig } from "util";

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
  drop: () => console.log("drop")
};

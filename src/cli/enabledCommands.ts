import type { ParseArgsConfig } from "util";

import { dbCliOptions, dbMethods } from "../db/db.cli";

export const enabledOptions: ParseArgsConfig["options"] = {
  ...dbCliOptions
};

export const enabledCommands: any = {
  db: dbMethods,
  matrix: {
    auth: () => console.log("auth")
  }
};

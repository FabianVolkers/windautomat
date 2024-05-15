import { dbMethods } from "../db/db.cli";

export const enabledCommands: any = {
  db: dbMethods,
  matrix: {
    auth: () => console.log("auth")
  }
};

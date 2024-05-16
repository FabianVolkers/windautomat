import { dbMethods } from "../db/db.cli";
import { encryptionCliMethods } from "../modules/encryption";

export const enabledCommands: any = {
  db: dbMethods,
  encryption: encryptionCliMethods,
  matrix: {
    auth: () => console.log("auth")
  }
};

import * as cli from "./encryption.cli";
import { updatePassword } from "./encryption.methods";

export const encryptionMethods = {
  updatePassword
};

export const encryptionCliMethods = {
  lock: cli.lock
};

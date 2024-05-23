import type { ServiceModule } from "../../types";
import { checkForUpdate, createBackup, loadParams, performUpdate, restoreBackup } from "./debian.logic";
import type { DebianParams } from "./debian.params";
import type { DebianServices } from "./debian.services";

export { debianMethods } from "./debian.methods";

export const debian: ServiceModule<DebianParams, DebianServices> = {
  loadParams,
  checkForUpdate,
  performUpdate,
  createBackup,
  restoreBackup
};

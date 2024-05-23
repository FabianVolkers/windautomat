import type { ServiceModule } from "../../types";
import type { OPNsenseParams } from "./opnsense.params";
import { checkForUpdate, loadParams, performUpdate, createBackup, restoreBackup } from "./opnsense.logic";
import { type OPNsenseServices } from "./opnsense.services";

// https://docs.opnsense.org/development/api/core/firmware.html

export const OPNsense: ServiceModule<OPNsenseParams, OPNsenseServices> = {
  loadParams,
  checkForUpdate,
  performUpdate,
  createBackup,
  restoreBackup
};

import type { ServiceModule } from "../../../types/module";
import type { OPNsenseConfig } from "./opnsense.config";
import { checkForUpdate, loadConfig, performUpdate } from "./opnsense.methods";
import { type OPNsenseServices } from "./opnsense.services";

// https://docs.opnsense.org/development/api/core/firmware.html

export const OPNsense: ServiceModule<OPNsenseConfig, OPNsenseServices> = {
  loadConfig,
  checkForUpdate,
  performUpdate
};

import type { AbstractServiceParams, ServiceModule } from "../../../types/module";
import type { OPNsenseConfig } from "./opnsense.config";
import { checkForUpdate, loadConfig, performUpdate } from "./opnsense.methods";
import { type OPNsenseServices, opnsenseServices } from "./opnsense.services";

// https://docs.opnsense.org/development/api/core/firmware.html

export type OPNsenseParams = AbstractServiceParams & {
  config: OPNsenseConfig;
  services: OPNsenseServices;
};

export const OPNsense: ServiceModule<OPNsenseParams> = {
  loadConfig,
  checkForUpdate,
  performUpdate
};

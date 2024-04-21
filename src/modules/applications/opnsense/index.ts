import type { AbstractServiceParams, ServiceModule } from "../../../types/module";
import type { OPNsenseConfig } from "./opnsense.config";
import { type OPNsenseServices, opnsenseServices } from "./opnsense.services"
import { loadConfig, checkForUpdate, performUpdate } from "./opnsense.methods";

// https://docs.opnsense.org/development/api/core/firmware.html

export type OPNsenseParams = AbstractServiceParams & {
    config: OPNsenseConfig;
    services: OPNsenseServices;
  }

export const opnsenseParams: OPNsenseParams = {
    // todo: nicer default config
    config: {
      OPNSENSE_API_KEY: "",
      OPNSENSE_API_SECRET: "",
      OPNSENSE_URL: ""
    },
    services: opnsenseServices
  }

export const OPNsense: ServiceModule<OPNsenseParams> = {
    loadConfig,
    checkForUpdate,
    performUpdate
  };

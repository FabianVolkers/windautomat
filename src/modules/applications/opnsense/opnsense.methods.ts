import { logger } from "../../../logger";
import type { OPNsenseConfig } from "./opnsense.config";
import { type OPNsenseServices, opnsenseServices } from "./opnsense.services";

export const loadParams: (id: string) => Promise<OPNsenseConfig> = async (id) => {
  logger.debug(`Loading config for ${id}`);
  return {
    OPNSENSE_URL: process.env.OPNSENSE_URL || "",
    OPNSENSE_API_KEY: process.env.OPNSENSE_API_KEY || "",
    OPNSENSE_API_SECRET: process.env.OPNSENSE_API_SECRET || ""
  };
};

export const checkForUpdate = async (
  config: OPNsenseConfig,
  services: OPNsenseServices = opnsenseServices
) => {
  const { performApiCall } = services;

  const data: any = await performApiCall("/api/core/firmware/status", config);

  if (data["status"] === "update") {
    console.log("Update available");
    return true;
  }

  return false;
};

export const performUpdate = async (
  config: OPNsenseConfig,
  services: OPNsenseServices = opnsenseServices
) => {
  const { performApiCall } = services;

  const data: any = await performApiCall("/api/core/firmware/upgrade", config);

  return true;
};

import { type OPNsenseParams, opnsenseParams } from "."
import { logger } from "../../../logger";
import type { OPNsenseConfig } from "./opnsense.config"
import { opnsenseServices, type OPNsenseServices } from "./opnsense.services";

export const loadConfig: (serviceName: string) => Promise<OPNsenseConfig> = async (serviceName) => {
    logger.debug(`Loading config for ${serviceName}`)
    return {
      OPNSENSE_URL: process.env.OPNSENSE_URL || "",
      OPNSENSE_API_KEY: process.env.OPNSENSE_API_KEY || "",
      OPNSENSE_API_SECRET: process.env.OPNSENSE_API_SECRET || ""
    };
  };
  
export const checkForUpdate = async (config: OPNsenseConfig, services: OPNsenseServices = opnsenseServices) => {
  
    const { performApiCall } = services;
  
    const data: any = await performApiCall("/api/core/firmware/status", config)
  
    if (data["status"] === "update") {
      console.log("Update available");
      return true;
    }
  
    return false;
  };
  
export const performUpdate = async (params: OPNsenseParams = opnsenseParams) => {
  
    const { config, services } = params;
  
    const { performApiCall } = services
  
    const data: any = await performApiCall("/api/core/firmware/upgrade", config)
  
    return true
  }
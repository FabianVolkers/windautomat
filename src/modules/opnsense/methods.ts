import { type OPNsenseParams, opnsenseParams } from "."

export const loadConfig = async (serviceName: string) => {
    return {
      OPNSENSE_URL: process.env.OPNSENSE_URL || "",
      OPNSENSE_API_KEY: process.env.OPNSENSE_API_KEY || "",
      OPNSENSE_API_SECRET: process.env.OPNSENSE_API_SECRET || ""
    };
  };
  
export const checkForUpdate = async (params: OPNsenseParams = opnsenseParams) => {
  
    const { config, services } = params;
  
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
import { getSecret } from "../bitwarden";
import type { ServiceModule } from "../types/module";

// https://docs.opnsense.org/development/api/core/firmware.html

type OPNsenseConfig = {
  OPNSENSE_URL: string;
  OPNSENSE_API_KEY: string;
  OPNSENSE_API_SECRET: string;
};

const opnsenseServices = {
  performApiCall: async (endpoint: string, config: OPNsenseConfig) => {
    const authBuffer =  Buffer.from(config.OPNSENSE_API_KEY + ":" + config.OPNSENSE_API_SECRET, 'base64');
    const response = await fetch(config.OPNSENSE_URL + endpoint, {
      method: "POST",
      headers: {
        Authorization: `Basic ${authBuffer.toString('base64')}`
      }
    });

    return await response.json();
  }
}


const loadConfig = async (serviceName: string) => {
  return {
    OPNSENSE_URL: process.env.OPNSENSE_URL || "",
    OPNSENSE_API_KEY: process.env.OPNSENSE_API_KEY || "",
    OPNSENSE_API_SECRET: process.env.OPNSENSE_API_SECRET || ""
  };
};

const checkForUpdate = async (config: OPNsenseConfig, services = opnsenseServices) => {

  const data: any = await services.performApiCall("/api/core/firmware/status", config)

  if (data["status"] === "update") {
    console.log("Update available");
    return true;
  }

  return false;
};

export const OPNsense: ServiceModule<OPNsenseConfig> = {
  loadConfig,
  checkForUpdate
};

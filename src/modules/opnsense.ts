import { getSecret } from "../bitwarden";
import type { ServiceModule, ServiceModule2, ServiceModule3, ServiceModule4 } from "../types/module";

// https://docs.opnsense.org/development/api/core/firmware.html

type OPNsenseConfig = {
  OPNSENSE_URL: string;
  OPNSENSE_API_KEY: string;
  OPNSENSE_API_SECRET: string;
};

type OPNsenseServices = {
  performApiCall: (endpoint: string, config: OPNsenseConfig) => Promise<any>;
}

type OPNsenseParams = {
  config: OPNsenseConfig;
  services: OPNsenseServices;
}

const opnsenseServices: OPNsenseServices = {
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

const opnsenseParams: OPNsenseParams = {
  config: {
    OPNSENSE_API_KEY: "",
    OPNSENSE_API_SECRET: "",
    OPNSENSE_URL: ""
  },
  services: opnsenseServices
}


const loadConfig = async (serviceName: string) => {
  return {
    OPNSENSE_URL: process.env.OPNSENSE_URL || "",
    OPNSENSE_API_KEY: process.env.OPNSENSE_API_KEY || "",
    OPNSENSE_API_SECRET: process.env.OPNSENSE_API_SECRET || ""
  };
};

const checkForUpdate = async (params: OPNsenseParams = opnsenseParams) => {

  const { config, services } = params;

  const { performApiCall } = services;

  const data: any = await performApiCall("/api/core/firmware/status", config)

  if (data["status"] === "update") {
    console.log("Update available");
    return true;
  }

  return false;
};

const performUpdate = async (params: OPNsenseParams = opnsenseParams) => {

  const { config, services } = params;

  const { performApiCall } = services

  const data: any = await performApiCall("/api/core/firmware/upgrade", config)

  return true
}


export const OPNsense: ServiceModule<OPNsenseParams, "config"> = {
  loadConfig,
  checkForUpdate,
  performUpdate
}


// export const OPNsense: ServiceModule<OPNsenseConfig> = {
//   loadConfig,
//   checkForUpdate
// };

// export const OPN: ServiceModule2<OPNsenseParams, "config", "services"> = {
//   loadConfig,
//   checkForUpdate,
//   performUpdate
// }

// export const OPN3: ServiceModule3<OPNsenseConfig, OPNsenseServices> = {
//   loadConfig,
//   checkForUpdate,
//   performUpdate
// }
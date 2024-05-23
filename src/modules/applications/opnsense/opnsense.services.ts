import type { OPNsenseParams } from "./opnsense.params";

export type OPNsenseServices = {
  performApiCall: (endpoint: string, config: OPNsenseParams) => Promise<any>;
};

export const opnsenseServices: OPNsenseServices = {
  performApiCall: async (endpoint: string, config: OPNsenseParams) => {
    const authBuffer = Buffer.from(config.OPNSENSE_API_KEY + ":" + config.OPNSENSE_API_SECRET, "base64");
    const response = await fetch(config.OPNSENSE_URL + endpoint, {
      method: "POST",
      headers: {
        Authorization: `Basic ${authBuffer.toString("base64")}`
      }
    });

    return await response.json();
  }
};

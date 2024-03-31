import type { ServiceModule } from "../types/module";

import { getSecret } from "../bitwarden";


type OPNsenseConfig = {
    OPNSENSE_URL: string,
    OPNSENSE_API_KEY: string,
    OPNSENSE_API_SECRET: string
}

const loadConfig = async (serviceName: string) => {
    return {
        OPNSENSE_URL: process.env.OPNSENSE_URL || "",
        OPNSENSE_API_KEY: process.env.OPNSENSE_API_KEY || "",
        OPNSENSE_API_SECRET: process.env.OPNSENSE_API_SECRET || "",
    }
}

const checkForUpdate = async (config: OPNsenseConfig) => {

    const response = await fetch(config.OPNSENSE_URL + "/api/core/firmware/status", {
        method: "POST",
        headers: {
            "Authorization": `Basic ${btoa(config.OPNSENSE_API_KEY + ':' + config.OPNSENSE_API_SECRET)}`
        }
    })
    
    const data: any = await response.json();
    
    if(data["status"] === "update"){
        console.log("Update available")
        return true;
    }

    return false;
}


export const OPNsense: ServiceModule<OPNsenseConfig> = {
    loadConfig,
    checkForUpdate,
}
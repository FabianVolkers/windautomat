import type { ServiceModule } from "../types/module";


type OPNsenseConfig = {
    OPNSENSE_URL: string,
    OPNSENSE_API_KEY: string,
    OPNSENSE_API_SECRET: string
}

const checkForUpdate = async (config: OPNsenseConfig) => {

    const response = await fetch(config.OPNSENSE_URL + "/api/core/firmware/status", {
        method: "POST",
        headers: {
            "Authorization": `Basic ${btoa(config.OPNSENSE_API_KEY + ':' + config.OPNSENSE_API_SECRET)}`
        }
    })
    
    const data = await response.json();
    
    if(data["status"] === "update"){
        console.log("Update available")
        return true;
    }

    return false;
}


export const OPNsense: ServiceModule<OPNsenseConfig> = {
    checkForUpdate,
    OPNsenseConfig
}
import type { ServiceModule } from "../types/module";

const OPNSENSE_URL = process.env.OPNSENSE_URL;
const OPNSENSE_API_KEY = process.env.OPNSENSE_API_KEY;
const OPNSENSE_API_SECRET = process.env.OPNSENSE_API_SECRET;


const checkForUpdate = () => {

    const response = await fetch(OPNSENSE_URL + "/api/core/firmware/status", {
        method: "POST",
        headers: {
            "Authorization": `Basic ${btoa(OPNSENSE_API_KEY + ':' + OPNSENSE_API_SECRET)}`
        }
    })
    
    const data = await response.json();
    
    if(data["status"] === "update"){
        console.log("Update available")
    }
}

export const OPNsense: ServiceModule = {
    checkForUpdate
}
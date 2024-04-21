import { getSecret } from "../bitwarden";
import type { AbstractConfig } from "../modules";

export const loadConfig = async (instanceConfig: AbstractConfig) => {
    // resolve bitwarden secrets for each key ending with bitwarden_secret_id

    const bw_secret_identifier = "bitwarden_secret_id";

    const secretKeys = Object.keys(instanceConfig).filter((key) => key.endsWith(bw_secret_identifier));

    const config = Object.assign({}, instanceConfig)

    for(const key of secretKeys){
        delete config[key];
        const secret = await getSecret(instanceConfig[key])
        const newKey = key.replace(bw_secret_identifier, "").toUpperCase()
        config[newKey] = secret;
    }

    return config;
}
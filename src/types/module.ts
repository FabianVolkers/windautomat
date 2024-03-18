import type { Type } from "typescript"

export type ServiceModule<ConfigType> = {
    checkForUpdate: (config: ConfigType) => Promise<boolean>,
    configType: Type
}
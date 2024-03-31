
export type ServiceModule<ConfigType> = {
    loadConfig: (serviceName: string) => Promise<ConfigType>,
    checkForUpdate: (config: ConfigType) => Promise<boolean>,
}
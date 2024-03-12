export type ServiceModule<ConfigType> = {
    checkForUpdate: (config: ConfigType) => Promise<boolean>
}
export type ServiceModule<ConfigType> = {
    checkForUpdate: (config: ConfigType) => void
}
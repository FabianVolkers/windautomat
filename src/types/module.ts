
export type ServiceModule<ServiceParams, config extends keyof ServiceParams> = {
  loadConfig: (serviceName: string) => Promise<ServiceParams[config]>;
  checkForUpdate: (params: ServiceParams) => Promise<boolean>;
  performUpdate: (params: ServiceParams) => Promise<boolean>;
};

// export type ServiceModule4<ModuleConfig> = {
//   loadConfig: (serviceName: string) => Promise<ModuleConfig>;
//   checkForUpdate: (config: ModuleConfig) => Promise<boolean>;
// };


// export type ServiceModule2<ServiceParams, config extends keyof ServiceParams, services extends keyof ServiceParams> = {
//   loadConfig: (serviceName: string) => Promise<ServiceParams[config]>;
//   checkForUpdate: (config: ServiceParams[config]) => Promise<boolean>;
//   performUpdate: (config: ServiceParams[config], services: ServiceParams[services]) => Promise<boolean>;
// };

// export type ServiceModule3<ModuleConfig, ModuleServices> = {
//   loadConfig: (serviceName: string) => Promise<ModuleConfig>;
//   checkForUpdate: (config: ModuleConfig) => Promise<boolean>;
//   performUpdate: (config: ModuleConfig, services: ModuleServices) => Promise<boolean>;
// };
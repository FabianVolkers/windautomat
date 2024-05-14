export type ServiceModule<
  ServiceParams extends { config: ServiceParams["config"]; services: ServiceParams["services"] }
> = {
  loadConfig: (serviceName: string) => Promise<ServiceParams["config"]>;
  checkForUpdate: (config: ServiceParams["config"], services?: ServiceParams["services"]) => Promise<boolean>;
  performUpdate: (config: ServiceParams["config"], services?: ServiceParams["services"]) => Promise<boolean>;
};

// export type ServiceModule<ServiceParams extends { config: any, services: any}> = {
//   loadConfig: (serviceName: string) => Promise<ServiceParams['config']>;
//   checkForUpdate: (params: ServiceParams) => Promise<boolean>;
//   performUpdate: (params: ServiceParams) => Promise<boolean>;
// };

export type AbstractServiceParams = {
  config: any;
  services: { [index: string]: any };
};

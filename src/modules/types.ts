// export type ServiceModule<
//   ServiceParams extends { params: ServiceParams["params"]; services: ServiceParams["services"] }
// > = {
//   loadConfig: (serviceName: string) => Promise<ServiceParams["params"]>;
//   checkForUpdate: (params: ServiceParams["params"], services?: ServiceParams["services"]) => Promise<boolean>;
//   performUpdate: (params: ServiceParams["params"], services?: ServiceParams["services"]) => Promise<boolean>;
//   createBackup: (params: ServiceParams["params"], services?: ServiceParams["services"]) => Promise<string>;
//   restoreBackup: (params: ServiceParams["params"], services?: ServiceParams["services"]) => Promise<string>;
// };

export type ServiceModule<Params, Services> = {
  loadParams: (id: string) => Promise<Params>;
  checkForUpdate: (taskId: string, params: Params, services?: Services) => Promise<string>;
  performUpdate: (taskId: string, params: Params, services?: Services) => Promise<string>;
  createBackup: (taskId: string, params: Params, services?: Services) => Promise<string>;
  restoreBackup: (taskId: string, params: Params, services?: Services) => Promise<string>;
};

// export type ServiceModule<ServiceParams extends { config: any, services: any}> = {
//   loadConfig: (serviceName: string) => Promise<ServiceParams['config']>;
//   checkForUpdate: (params: ServiceParams) => Promise<boolean>;
//   performUpdate: (params: ServiceParams) => Promise<boolean>;
// };

export type AbstractParams = {
  taskId: string;
  [index: string]: any;
};

export type AbstractServices = {
  [index: string]: any;
};

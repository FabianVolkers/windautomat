import type { Instance } from "../../modules/service.schema";
import type { IServerParams } from "../../rpc";
import type { AbstractServiceParams, ServiceModule } from "../../types/module";
import { configMethods } from "../config";
import { serviceMethods } from "../services";

async function getInstance(params: {id: string}, serverParams: IServerParams){
    const { sql } = serverParams.services;

  const [instance] = await sql<Instance[]>`
    SELECT * FROM instances WHERE serivces.id = ${params.id};
  `;

  return instance
}

async function getInstanceUpdate(params: {id: string}, serverParams: IServerParams) {

    const { loadConfig } = serverParams.services

    const { getService } = serviceMethods
    const { getConfig } = configMethods

    const instance = await getInstance(params, serverParams)
    const service = await getService({id: instance.service_id}, serverParams);
    const module: ServiceModule<AbstractServiceParams> = serverParams.modules[service.service_module]
  
    if(!module) throw new Error(`Module ${service.service_module} does not exist`);
  
    const moduleConfig = await getConfig({instance_id: instance.id, config_table: service.config_table}, serverParams)
    const config = loadConfig(moduleConfig);

    const udpdateAvailable = await module.checkForUpdate(config);
  
    if(udpdateAvailable){
      return true
    }
  
    return false
  }

  export const instanceMethods = {
    getInstance,
    getInstanceUpdate
  }


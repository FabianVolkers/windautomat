import type { IServerParams } from "../../rpc";
import type { Service } from "../../modules/service.schema";
import type { AbstractServiceParams, ServiceModule } from "../../types/module";

async function getServices(params: {}, serverParams: IServerParams) {
  const { sql } = serverParams.services;

  const services = await sql<Service[]>`
    SELECT * FROM services;
  `;

  return services;
}

async function getService(params: {id: string}, serverParams: IServerParams) {
  const { sql } = serverParams.services;

  const [service] = await sql<Service[]>`
    SELECT * FROM services WHERE serivces.id = ${params.id};
  `;

  return service
}


async function getServiceUpdate(params: {id: string}, serverParams: IServerParams) {

  const service = await getService(params, serverParams);
  const module: ServiceModule<AbstractServiceParams> = serverParams.modules[service.service_module]

  if(!module) throw new Error(`Module ${service.service_module} does not exist`);

  const udpdateAvailable = await module.checkForUpdate();

  if(udpdateAvailable){
    return true
  }

  return false
}

export const serviceMethods = {
  getServices,
  getService,
  getServiceUpdate
};

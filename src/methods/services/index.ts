import type { IServerParams } from "../../rpc";
import type { Service } from "../../modules/service.schema";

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




export const serviceMethods = {
  getServices,
  getService
};

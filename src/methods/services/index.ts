import type { IServerParams } from "../../rpc";
import type { Service } from "../../modules/service.schema";

async function getServices(params: {}, serverParams: IServerParams) {
  const { sql } = serverParams.services;

  const services = await sql<Service[]>`
    SELECT * FROM services;
  `;

  return services;
}

export const serviceMethods = {
  getServices: getServices
};

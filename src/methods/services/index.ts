import type { IServerParams } from "../../rpc";

async function getServices(params: {}, serverParams: IServerParams) {
  const { sql } = serverParams.services;

  const services = await sql`
    SELECT * FROM services;
  `;

  return services;
}

export const serviceMethods = {
  getServices: getServices
};

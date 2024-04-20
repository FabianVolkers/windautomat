import type { IServerParams } from "../../rpc";
import type { Service } from "../../modules/service.schema";

async function getConfig(params: {instance_id: string, config_table: string}, serverParams: IServerParams) {
  const { sql } = serverParams.services;

  const {instance_id, config_table } = params

  const [config] = await sql<Service[]>`
    SELECT * FROM ${config_table} WHERE instance_id=${instance_id};
  `;

  return config;
}



export const configMethods = {
  getConfig
};

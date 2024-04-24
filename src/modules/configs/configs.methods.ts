import type { Service } from "../../modules/service.schema";
import type { IServerParams } from "../../rpc";

export async function getConfig(params: { instance_id: string; config_table: string }, serverParams: IServerParams) {
  const { sql } = serverParams.services;

  const { instance_id, config_table } = params;

  const [config] = await sql<Service[]>`
    SELECT * FROM ${config_table} WHERE instance_id=${instance_id};
  `;

  return config;
}

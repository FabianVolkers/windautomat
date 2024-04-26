import type { AbstractConfig } from "..";
import type { IServerParams } from "../../rpc";

const deploymentFKColumn = "instance_id"; // TODO: change to deployment_id

export async function getConfig(params: { deployment_id: string; config_table: string }, serverParams: IServerParams) {
  const { sql } = serverParams.services;

  const { deployment_id, config_table } = params;

  const cols = await sql`
    SELECT
      column_name
    FROM
      information_schema.columns
    WHERE
      table_name = ${config_table}
      AND column_name != ${deploymentFKColumn};
  `;

  const [config] = await sql<AbstractConfig[]>`
    SELECT
      ${sql(cols.map((c) => c.column_name))}
    FROM
      ${sql(config_table)}
    WHERE
      ${sql(deploymentFKColumn)} = ${deployment_id};
  `;

  return config;
}

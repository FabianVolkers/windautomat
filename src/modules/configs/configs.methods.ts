import type { IServerParams } from "../../rpc";
import type { AbstractParams } from "../types";

const deploymentFKColumn = "instance_id"; // TODO: change to deployment_id

export async function getConfig(
  params: { deployment_id: string; config_table: string },
  serverParams: IServerParams
) {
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

  const [config] = await sql<AbstractParams[]>`
    SELECT
      ${sql(cols.map((c) => c.column_name))}
    FROM
      ${sql(config_table)}
    WHERE
      ${sql(deploymentFKColumn)} = ${deployment_id};
  `;

  return config;
}

export async function createConfig(
  params: { deployment_id: string; config_table: string; config: AbstractParams },
  serverParams: IServerParams
) {
  const { sql } = serverParams.services;

  const { deployment_id, config_table, config } = params;

  // validate config schema
  config["deployment_id"] = deployment_id;

  const [keys, values] = [Object.keys(config), Object.values(config)];

  console.log(keys, values);

  const dbConfig = await sql`
    INSERT INTO
      ${sql(config_table)} (${sql(keys)})
    VALUES
      (${sql(values)})
    RETURNING
      *;
  `;

  return dbConfig;
}

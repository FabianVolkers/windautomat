import { sql } from "../../db/sql";
import { sqlAnd, sqlQueryParams } from "../../helpers/db";
import type { OperatingSystem } from "./operatingSystems.schema";

export async function getOperatingSystems(params?: Partial<OperatingSystem>, services = { sql }) {
  const { sql } = services;

  const queryParams = sqlQueryParams(params);

  const operatingSystems = await sql<OperatingSystem[]>`
    SELECT
      *
    FROM
      operating_systems ${queryParams.length > 0
      ? sql`
          WHERE
            ${sqlAnd(queryParams)}
        `
      : sql``};
  `;

  return operatingSystems;
}

export async function getOperatingSystem(params: { id: string }, services = { sql }) {
  const { sql } = services;

  const [operatingSystem] = await sql<OperatingSystem[]>`
    SELECT
      *
    FROM
      operating_systems
    WHERE
      operating_systems.id = ${params.id};
  `;

  return operatingSystem;
}

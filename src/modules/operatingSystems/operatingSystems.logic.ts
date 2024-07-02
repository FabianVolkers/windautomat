import { sql } from "../../db/sql";
import { sqlAnd, sqlQueryParams } from "../../helpers/db";
import type {
  OperatingSystem,
  OperatingSystemCreateDTO,
  OperatingSystemDeleteDTO,
  OperatingSystemGetMultiDTO,
  OperatingSystemUpdateDTO
} from "./operatingSystems.schema";

export async function getOperatingSystems(params?: OperatingSystemGetMultiDTO, services = { sql }) {
  const { sql } = services;

  const queryParams = sqlQueryParams(params);

  const operatingSystems = await sql<OperatingSystem[]>`
    SELECT
      *
    FROM
      windautomat.operating_systems ${queryParams.length > 0
      ? sql`
          WHERE
            ${sqlAnd(queryParams)}
        `
      : sql``};
  `;

  return operatingSystems;
}

export async function createOperatingSystem(params: OperatingSystemCreateDTO, services = { sql }) {
  const { sql } = services;

  const [operatingSystem] = await sql<OperatingSystem[]>`
    INSERT INTO
      windautomat.operating_systems ${sql(params)}
    RETURNING
      *;
  `;
  return operatingSystem;
}

export async function updateOperatingSystem(params: OperatingSystemUpdateDTO, services = { sql }) {
  const { sql } = services;

  const [operatingSystem] = await sql<OperatingSystem[]>`
    UPDATE windautomat.operating_systems
    SET
      ${sql(params)}
    WHERE
      id = ${params.id}
    RETURNING
      *;
  `;

  return operatingSystem;
}

export async function deleteOperatingSystem(params: OperatingSystemDeleteDTO, services = { sql }) {
  const { sql } = services;

  await sql`
    DELETE FROM windautomat.operating_systems
    WHERE
      id = ${params.id};
  `;
}

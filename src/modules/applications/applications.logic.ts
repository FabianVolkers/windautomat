import { sql } from "../../db/sql";
import { sqlAnd, sqlQueryParams } from "../../helpers/db";
import type {
  Application,
  ApplicationCreateDTO,
  ApplicationDeleteDTO,
  ApplicationGetMultiDTO,
  ApplicationUpdateDTO
} from "./applications.schema";

export async function getApplications(params?: ApplicationGetMultiDTO, services = { sql }) {
  const { sql } = services;

  const queryParams = sqlQueryParams(params);

  const applications = await sql<Application[]>`
    SELECT
      *
    FROM
      windautomat.applications ${queryParams.length > 0
      ? sql`
          WHERE
            ${sqlAnd(queryParams)}
        `
      : sql``};
  `;

  return applications;
}

export async function createApplication(params: ApplicationCreateDTO, services = { sql }) {
  const { sql } = services;

  const [application] = await sql<Application[]>`
    INSERT INTO
      windautomat.applications ${sql(params)}
    RETURNING
      *;
  `;

  return application;
}

export async function updateApplication(params: ApplicationUpdateDTO, services = { sql }) {
  const { sql } = services;

  const [application] = await sql<Application[]>`
    UPDATE windautomat.applications
    SET
      ${sql(params)}
    WHERE
      id = ${params.id}
    RETURNING
      *;
  `;
  return application;
}

export async function deleteApplication(params: ApplicationDeleteDTO, services = { sql }) {
  const { sql } = services;

  await sql`
    DELETE FROM windautomat.applications
    WHERE
      id = ${params.id};
  `;

  return;
}

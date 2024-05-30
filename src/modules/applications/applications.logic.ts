import { sql } from "../../db/sql";
import type {
  Application,
  ApplicationCreateDTO,
  ApplicationID,
  ApplicationUpdateDTO
} from "./applications.schema";

export async function getApplications(params: {}, services = { sql }) {
  const { sql } = services;

  const applications = await sql<Application[]>`
    SELECT
      *
    FROM
      windautomat.applications;
  `;

  return applications;
}

export async function getApplication(params: { id: string }, services = { sql }) {
  const { sql } = services;

  const [application] = await sql<Application[]>`
    SELECT
      *
    FROM
      windautomat.applications
    WHERE
      applications.id = ${params.id};
  `;

  return application;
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

export async function deleteApplication(params: ApplicationID, services = { sql }) {
  const { sql } = services;

  await sql`
    DELETE FROM windautomat.applications
    WHERE
      id = ${params.id};
  `;
}

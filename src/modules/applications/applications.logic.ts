import { sql } from "../../db/sql";
import type { Application } from "./applications.schema";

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

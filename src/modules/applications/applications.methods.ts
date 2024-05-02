import type { IServerParams } from "../../rpc";
import type { Application } from "./applications.schema";

export async function getApplications(params: {}, serverParams: IServerParams) {
  const { sql } = serverParams.services;

  const applications = await sql<Application[]>`
    SELECT
      *
    FROM
      applications;
  `;

  return applications;
}

export async function getApplication(params: { id: string }, serverParams: IServerParams) {
  const { sql } = serverParams.services;

  const [application] = await sql<Application[]>`
    SELECT
      *
    FROM
      applications
    WHERE
      application.id = ${params.id};
  `;

  return application;
}

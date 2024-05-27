import { sql } from "../../db/sql";
import type { Deployment } from "./deployments.schema";

export async function getDeployment(params: { id: string }, services = { sql }) {
  const { sql } = services;

  const [deployment] = await sql<Deployment[]>`
    SELECT
      *
    FROM
      windautomat.deployments
    WHERE
      deployments.id = ${params.id};
  `;

  return deployment;
}


export async function getDeployments(params: {}, services = {sql}){
    const { sql } = services;

    const deployments = await sql<Deployment[]>`
      SELECT
        *
      FROM
        windautomat.deployments;
    `;
  
    return deployments;
  }
}
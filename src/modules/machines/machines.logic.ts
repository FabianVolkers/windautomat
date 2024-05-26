import { sql } from "../../db/sql";
import type { Machine } from "./machines.schema";

export async function getMachineForDeployment(deploymentId: string, services = { sql }) {
  const { sql } = services;

  const [machine] = await sql<Machine[]>`
    SELECT
      *
    FROM
      windautomat.machines
    WHERE
      machines.id = (
        SELECT
          machine_id
        FROM
          windautomat.deployments
        WHERE
          id = ${deploymentId}
      )
  `;

  return machine;
}

export async function getMachine(machineId: string, services = { sql }) {
  const { sql } = services;

  const [machine] = await sql<Machine[]>`
    SELECT
      *
    FROM
      windautomat.machines
    WHERE
      machines.id = ${machineId};
  `;

  return machine;
}

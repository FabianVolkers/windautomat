import { sql } from "../../db/sql";
import type { Machine, MachineUpdateDTO } from "./machines.schema";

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

export async function getMachines(params?: Partial<Machine>, services = { sql }) {
  const { sql } = services;

  const machines = await sql<Machine[]>`
    SELECT
      *
    FROM
      windautomat.machines ${params ? `WHERE ${sql(params)}` : sql``};
  `;

  return machines;
}

export async function updateMachine(params: MachineUpdateDTO, services = { sql }) {
  const { sql } = services;

  const machineDTO = params;

  const [machine] = await sql<Machine[]>`
    UPDATE windautomat.deployments
    SET
      ${sql(machineDTO)}
    WHERE
      id = ${machineDTO.id}
    RETURNING
      *;
  `;

  return machine;
}

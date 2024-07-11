import { sql } from "../../db/sql";
import { resolveSecrets } from "../../bitwarden";
import { sqlAnd, sqlQueryParams } from "../../helpers/db";
import type {
  Machine,
  MachineCreateDTO,
  MachineDeleteDTO,
  MachineGetManyDTO,
  MachineGetOneDTO,
  MachineUpdateDTO
} from "./machines.schema";
import { logger } from "../../logger";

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

export async function getMachine(params: MachineGetOneDTO, services = { sql }) {
  const { sql } = services;

  const [machine] = await sql<Machine[]>`
    SELECT
      machines.id,
      machines.type,
      machines.operating_system_id,
      machines.fqdn,
      machines.ssh_private_key__bitwarden_secret_id,
      machines.operating_system_update_available,
      virtual_machine_details.id AS vm_id,
      virtual_machine_details.hypervisor_id,
      last_update_check,
      last_update
    FROM
      windautomat.machines
      LEFT OUTER JOIN windautomat.virtual_machine_details ON machines.ID = virtual_machine_details.machine_id
      LEFT JOIN LATERAL get_latest_task_timestamp (
        machines.id,
        machines.operating_system_id,
        'checkForUpdate',
        'operating_system_id'
      ) last_update_check ON TRUE
      LEFT JOIN LATERAL get_latest_task_timestamp (
        machines.id,
        machines.operating_system_id,
        'performUpdate',
        'operating_system_id'
      ) last_update ON TRUE
    WHERE
      machines.id = ${params.id};
  `;

  return machine;
}

export async function getMachines(params?: MachineGetManyDTO, services = { sql }) {
  const { sql } = services;

  let realParams: any = params;
  if (params?.id) {
    realParams = {
      ...params,
      "machines.id": params.id
    };
    delete realParams.id;
  }

  const queryParams = sqlQueryParams(realParams);

  const machines = await sql<Machine[]>`
    SELECT
      machines.id,
      machines.type,
      machines.operating_system_id,
      machines.fqdn,
      machines.ssh_private_key__bitwarden_secret_id,
      machines.operating_system_update_available,
      last_update_check,
      last_update,
      virtual_machine_details.id AS vm_id,
      virtual_machine_details.hypervisor_id
    FROM
      windautomat.machines
      LEFT OUTER JOIN windautomat.virtual_machine_details ON machines.ID = virtual_machine_details.machine_id
      LEFT JOIN LATERAL get_latest_task_timestamp (
        machines.id,
        machines.operating_system_id,
        'checkForUpdate',
        'operating_system_id'
      ) last_update_check ON TRUE
      LEFT JOIN LATERAL get_latest_task_timestamp (
        machines.id,
        machines.operating_system_id,
        'performUpdate',
        'operating_system_id'
      ) last_update ON TRUE ${queryParams.length > 0
      ? sql`
          WHERE
            ${sqlAnd(queryParams)}
        `
      : sql``};
  `;

  return machines;
}

export async function updateMachine(params: MachineUpdateDTO, services = { sql }) {
  const { sql } = services;

  logger.debug(`Updating machine with params: ${JSON.stringify(params)}`);

  const machineTableParams = { ...params };
  delete machineTableParams.vm_id;
  delete machineTableParams.hypervisor_id;

  const vmDetailsTableParams = {
    id: params.vm_id,
    hypervisor_id: params.hypervisor_id
  };

  for (const [key, value] of Object.entries(vmDetailsTableParams)) {
    if (value === undefined) delete vmDetailsTableParams[key as "id" | "hypervisor_id"];
  }

  await sql.begin(async (sql) => {
    await sql`
      UPDATE windautomat.machines
      SET
        ${sql(machineTableParams)}
      WHERE
        id = ${machineTableParams.id};
    `;

    if (Object.entries(vmDetailsTableParams).length > 0) {
      await sql`
        UPDATE windautomat.virtual_machine_details
        SET
          ${sql(vmDetailsTableParams)}
        WHERE
          machine_id = ${machineTableParams.id};
      `;
    }
  });

  const machine = await getMachine({ id: params.id });

  return machine;
}

export async function deleteMachine(params: MachineDeleteDTO, services = { sql }) {
  const { sql } = services;

  await sql`
    DELETE FROM windautomat.machines
    WHERE
      id = ${params.id}
  `;
}

export async function createMachine(params: MachineCreateDTO, services = { sql }) {
  const { sql } = services;

  const [m] = await sql<MachineUpdateDTO[]>`
    INSERT INTO
      windautomat.machines ${sql(params)}
    RETURNING
      *;
  `;

  const machine = await getMachine({ id: m.id });

  return machine;
}

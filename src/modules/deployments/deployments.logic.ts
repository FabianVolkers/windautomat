import { sql } from "../../db/sql";
import { sqlAnd, sqlQueryParams } from "../../helpers/db";
import type {
  Deployment,
  DeploymentCreateDTO,
  DeploymentDeleteDTO,
  DeploymentGetManyDTO,
  DeploymentUpdateDTO
} from "./deployments.schema";

export async function getDeployments(params?: DeploymentGetManyDTO, services = { sql }) {
  const { sql } = services;

  const queryParams = sqlQueryParams(params);

  const deployments = await sql<Deployment[]>`
    SELECT
      *
    FROM
      windautomat.deployments
      LEFT OUTER JOIN get_latest_task_timestamp (
        deployments.id,
        deployments.application_id,
        'checkForUpdate',
        'application_id'
      ) last_update_check ON TRUE
      LEFT OUTER JOIN get_latest_task_timestamp (
        deployments.id,
        deployments.application_id,
        'performUpdate',
        'application_id'
      ) last_update ON TRUE ${queryParams.length > 0
      ? sql`
          WHERE
            ${sqlAnd(queryParams)}
        `
      : sql``};
  `;

  return deployments;
}

export async function getDeploymentsForTreeView(params?: {}, services = { sql }) {
  const { sql } = services;

  const deployments = await sql<
    { id: string; name: string; machine_fqdn: string; hypervisor_fqdn: string }[]
  >`
    SELECT
      deployments.ID,
      applications.NAME,
      machines.fqdn AS machine_fqdn,
      hypervisors.fqdn AS hypervisor_fqdn
    FROM
      windautomat.deployments
      LEFT OUTER JOIN windautomat.machines ON deployments.machine_ID = machines.ID
      LEFT OUTER JOIN windautomat.applications ON deployments.APPLICATION_ID = applications.ID
      LEFT OUTER JOIN windautomat.virtual_machine_details ON machines.ID = virtual_machine_details.machine_id
      LEFT OUTER JOIN windautomat.hypervisors ON virtual_machine_details.hypervisor_id = hypervisors.id;
  `;

  return deployments;
}

export async function updateDeployment(params: DeploymentUpdateDTO, services = { sql }) {
  const { sql } = services;

  const deploymentDTO = params;

  const [d] = await sql<DeploymentUpdateDTO[]>`
    UPDATE windautomat.deployments
    SET
      ${sql(deploymentDTO)}
    WHERE
      id = ${deploymentDTO.id}
    RETURNING
      *;
  `;

  const [deployment] = await getDeployments({ id: d.id });

  return deployment;
}

export async function createDeployment(params: DeploymentCreateDTO, services = { sql }) {
  const { sql } = services;

  const [d] = await sql<DeploymentUpdateDTO[]>`
    INSERT INTO
      windautomat.deployments ${sql(params)}
    RETURNING
      *;
  `;

  const [deployment] = await getDeployments({ id: d.id });

  return deployment;
}

export async function deleteDeployment(params: DeploymentDeleteDTO, services = { sql }) {
  await sql`
    DELETE FROM windautomat.deployments
    WHERE
      id = ${params.id};
  `;
}

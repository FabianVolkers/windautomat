import { sql } from "../../db/sql";
import { sqlAnd, sqlQueryParams } from "../../helpers/db";
import type { Deployment, DeploymentUpdateDTO } from "./deployments.schema";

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

export async function getDeployments(params?: Partial<Deployment>, services = { sql }) {
  const { sql } = services;

  const queryParams = sqlQueryParams(params);

  const deployments = await sql<Deployment[]>`
    SELECT
      *
    FROM
      windautomat.deployments ${queryParams.length > 0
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

export async function getDeploymentsUpdateAvailable(params?: {}, services = { sql }) {
  const { sql } = services;

  const updatableDeployments = await sql<Deployment[]>`
    SELECT
      *
    FROM
      windautomat.deployments
      LEFT OUTER JOIN windautomat.machines ON deployments.machine_id = machines.id
    WHERE
      machines.operating_system_update_available = TRUE
      OR deployments.application_update_available = TRUE;
  `;

  return updatableDeployments;
}

export async function updateDeployment(params: DeploymentUpdateDTO, services = { sql }) {
  const { sql } = services;

  const deploymentDTO = params;

  const [deployment] = await sql<Deployment[]>`
    UPDATE windautomat.deployments
    SET
      ${sql(deploymentDTO)}
    WHERE
      id = ${deploymentDTO.id}
    RETURNING
      *;
  `;

  return deployment;
}

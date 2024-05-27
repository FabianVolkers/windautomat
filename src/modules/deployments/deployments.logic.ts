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

export async function getDeployments(params?: {}, services = { sql }) {
  const { sql } = services;

  const deployments = await sql<Deployment[]>`
    SELECT
      *
    FROM
      windautomat.deployments;
  `;

  return deployments;
}

export async function getDeploymentsForTreeView(params?: {}, services = { sql }) {
  const { sql } = services;

  const deployments = await sql<
    { id: string; name: string; machine_fqdn: string; hypervisor_fqdn: string }[]
  >`
    SELECT
      DEPLOYMENTS.ID,
      APPLICATIONS.NAME,
      MACHINES.FQDN AS machine_fqdn,
      HYPERVISORs.fqdn AS hypervisor_fqdn
    FROM
      WINDAUTOMAT.DEPLOYMENTS
      LEFT OUTER JOIN WINDAUTOMAT.MACHINES ON DEPLOYMENTS.MACHINE_ID = MACHINES.ID
      LEFT OUTER JOIN WINDAUTOMAT.APPLICATIONS ON DEPLOYMENTS.APPLICATION_ID = APPLICATIONS.ID
      LEFT OUTER JOIN WINDAUTOMAT.VIRTUAL_MACHINE_DETAILS ON MACHINES.ID = VIRTUAL_MACHINE_DETAILS.MACHINE_ID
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
    WHERE
      operating_system_update_available = TRUE
      OR application_update_available = TRUE;
  `;

  return updatableDeployments;
}

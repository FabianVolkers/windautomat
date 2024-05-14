import type { Deployment } from "./deployments.schema";
import type { IServerParams } from "../../rpc";
import type { AbstractServiceParams, ServiceModule } from "../../types/module";
import { applicationMethods } from "../applications";
import { configMethods } from "../configs";

async function getDeployment(params: { id: string }, serverParams: IServerParams) {
  const { sql } = serverParams.services;

  const [deployment] = await sql<Deployment[]>`
    SELECT
      *
    FROM
      deployments
    WHERE
      deployments.id = ${params.id};
  `;

  return deployment;
}

async function getDeploymentUpdate(params: { id: string }, serverParams: IServerParams) {
  const { loadConfig } = serverParams.services;

  const { getApplication } = applicationMethods;
  const { getConfig } = configMethods;

  const deployment = await getDeployment(params, serverParams);
  const application = await getApplication({ id: deployment.application_id }, serverParams);
  const module: ServiceModule<AbstractServiceParams> = serverParams.modules[application.application_module];

  if (!module) throw new Error(`Module ${application.application_module} does not exist`);

  const moduleConfig = await getConfig(
    { deployment_id: deployment.id, config_table: application.config_table },
    serverParams
  );
  const config = loadConfig(moduleConfig);

  const udpdateAvailable = await module.checkForUpdate(config);

  if (udpdateAvailable) {
    return true;
  }

  return false;
}

export const deploymentMethods = {
  getDeployment,
  getDeploymentUpdate
};

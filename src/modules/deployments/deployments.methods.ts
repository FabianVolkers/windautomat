import type { Deployment } from "./deployments.schema";
import type { IServerParams } from "../../rpc";
import type { AbstractParams, AbstractServices, ServiceModule } from "../types";
import { applicationMethods } from "../applications";
import { configMethods } from "../configs";
import * as logic from "./deployments.logic";

async function getDeployment(params: { id: string }, serverParams: IServerParams) {
  const { sql } = serverParams.services;
  const deployment = logic.getDeployment(params, { sql });

  return deployment;
}

async function getDeployments(params: Partial<Deployment>, serverParams: IServerParams) {
  const { sql } = serverParams.services;
  const deployments = await logic.getDeployments(params, { sql });

  return deployments;
}

async function getDeploymentUpdate(params: { id: string }, serverParams: IServerParams) {
  const { loadConfig } = serverParams.services;

  const { getApplication } = applicationMethods;
  const { getConfig } = configMethods;

  const deployment = await getDeployment(params, serverParams);
  const application = await getApplication({ id: deployment.application_id }, serverParams);
  const module: ServiceModule<AbstractParams, AbstractServices> =
    serverParams.modules[application.module_name];

  if (!module) throw new Error(`Module ${application.module_name} does not exist`);

  const moduleConfig = await getConfig(
    { deployment_id: deployment.id, config_table: application.config_table },
    serverParams
  );
  const moduleParams = await loadConfig(moduleConfig);

  const udpdateAvailable = await module.checkForUpdate(moduleParams, serverParams.services);

  if (udpdateAvailable) {
    return true;
  }

  return false;
}

export const deploymentMethods = {
  getDeployment,
  getDeployments,
  getDeploymentUpdate
};

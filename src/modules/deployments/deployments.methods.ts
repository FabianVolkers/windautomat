import type { Deployment } from "./deployments.schema";
import type { IServerParams } from "../../rpc";
import type { AbstractParams, AbstractServices, ServiceModule } from "../types";
import { applicationMethods } from "../applications";
import { configMethods } from "../configs";

export async function getDeployment(params: { id: string }, serverParams: IServerParams) {
  const { getDeployment } = serverParams.modules;
  const deployment = getDeployment(params);

  return deployment;
}

export async function getDeployments(params: Partial<Deployment>, serverParams: IServerParams) {
  const { getDeployments } = serverParams.modules;
  const deployments = await getDeployments(params);

  return deployments;
}

export async function getDeploymentUpdate(params: { id: string }, serverParams: IServerParams) {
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

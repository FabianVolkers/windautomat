import type {
  DeploymentCreateDTO,
  DeploymentDeleteDTO,
  DeploymentGetManyDTO,
  DeploymentGetOneDTO,
  DeploymentUpdateDTO
} from "./deployments.schema";
import type { IServerParams } from "../../rpc";
import type { AbstractParams, AbstractServices, ServiceModule } from "../types";
import { applicationMethods } from "../applications";
import { configMethods } from "../configs";

export async function getDeployment(params: DeploymentGetOneDTO, serverParams: IServerParams) {
  const { getDeployments } = serverParams.modules;
  const [deployment] = await getDeployments(params);

  return deployment;
}

export async function getDeployments(params: DeploymentGetManyDTO, serverParams: IServerParams) {
  const { getDeployments } = serverParams.modules;
  const deployments = await getDeployments(params);

  return deployments;
}

export async function createDeployment(params: DeploymentCreateDTO, serverParams: IServerParams) {
  const { createDeployment } = serverParams.modules;

  const deployment = await createDeployment(params);

  return deployment;
}

export async function updateDeployment(params: DeploymentUpdateDTO, serverParams: IServerParams) {
  const { updateDeployment } = serverParams.modules;

  const deployment = await updateDeployment(params);

  return deployment;
}

export async function deleteDeployment(params: DeploymentDeleteDTO, serverParams: IServerParams) {
  const { deleteDeployment } = serverParams.modules;

  await deleteDeployment(params);
}

import type {
  Deployment,
  DeploymentCreationDTO,
  DeploymentID,
  DeploymentUpdateDTO
} from "./deployments.schema";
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

export async function createDeployment(params: DeploymentCreationDTO, serverParams: IServerParams) {
  const { createDeployment } = serverParams.modules;

  const deployment = await createDeployment(params);

  return deployment;
}

export async function updateDeployment(params: DeploymentUpdateDTO, serverParams: IServerParams) {
  const { updateDeployment } = serverParams.modules;

  const deployment = await updateDeployment(params);

  return deployment;
}

export async function deleteDeployment(params: DeploymentID, serverParams: IServerParams) {
  const { deleteDeployment } = serverParams.modules;

  await deleteDeployment(params);
}

import type { IServerParams } from "../../../rpc";
import { getMachineForDeployment } from "../../machines/machines.logic";
import * as debian from "./debian.logic";

export async function checkForUpdate(params: { deploymentId: string }, serverParams: IServerParams) {
  const { deploymentId } = params;
  const { sql } = serverParams.services;
  const machine = await getMachineForDeployment(deploymentId, { sql });
  return debian.checkForUpdate(machine);
}

export async function updateRepositories(params: { deploymentId: string }, serverParams: IServerParams) {
  const { deploymentId } = params;
  const { sql } = serverParams.services;
  const machine = await getMachineForDeployment(deploymentId, { sql });
  return debian.updateRepositories(machine);
}

export async function performUpdate(params: { deploymentId: string }, serverParams: IServerParams) {
  const { deploymentId } = params;
  const { sql } = serverParams.services;
  const machine = await getMachineForDeployment(deploymentId, { sql });
  return debian.performUpdate(machine);
}

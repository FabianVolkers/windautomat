import type { IServerParams } from "../../../rpc";
import { getMachineForDeployment } from "../../machines/machines.logic";
import * as logic from "./debian.logic";

async function checkForUpdate(params: { deploymentId: string }, serverParams: IServerParams) {
  const { deploymentId } = params;
  const { sql } = serverParams.services;
  const machine = await getMachineForDeployment(deploymentId, { sql });
  return logic.checkForUpdate(machine);
}

async function updateRepositories(params: { deploymentId: string }, serverParams: IServerParams) {
  const { deploymentId } = params;
  const { sql } = serverParams.services;
  const machine = await getMachineForDeployment(deploymentId, { sql });
  return logic.updateRepositories(machine);
}

async function performUpdate(params: { deploymentId: string }, serverParams: IServerParams) {
  const { deploymentId } = params;
  const { sql } = serverParams.services;
  const machine = await getMachineForDeployment(deploymentId, { sql });
  return logic.performUpdate(machine);
}

export const debianMethods = {
  checkForUpdate,
  updateRepositories,
  performUpdate
};

import type { IServerParams } from "../../rpc";
import * as logic from "./operatingSystems.logic";

export async function getOperatingSystems(params: {}, serverParams: IServerParams) {
  const { sql } = serverParams.services;

  const operatingSystems = await logic.getOperatingSystems(params, { sql });

  return operatingSystems;
}

export async function getOperatingSystem(params: { id: string }, serverParams: IServerParams) {
  const { sql } = serverParams.services;

  const operatingSystem = await logic.getOperatingSystem(params, { sql });

  return operatingSystem;
}

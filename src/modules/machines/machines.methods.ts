import type { IServerParams } from "../../rpc";
import type { Machine } from "./machines.schema";
import * as logic from "./machines.logic";

export async function getMachines(params: Partial<Machine>, serverParams: IServerParams) {
  const { sql } = serverParams.services;

  const machines = await logic.getMachines(params, { sql });

  return machines;
}

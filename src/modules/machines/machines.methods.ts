import type { IServerParams } from "../../rpc";
import type { Machine, MachineCreateDTO, MachineID, MachineUpdateDTO } from "./machines.schema";
import * as logic from "./machines.logic";

export async function getMachines(params: Partial<Machine>, serverParams: IServerParams) {
  const { sql } = serverParams.services;

  const machines = await logic.getMachines(params, { sql });

  return machines;
}

export async function updateMachine(params: MachineUpdateDTO, serverParams: IServerParams) {
  const { sql } = serverParams.services;

  const machine = await logic.updateMachine(params, { sql });

  return machine;
}

export async function createMachine(params: MachineCreateDTO, serverParams: IServerParams) {
  const { sql } = serverParams.services;

  const machine = await logic.createMachine(params, { sql });

  return machine;
}

export async function deleteMachine(params: MachineID, serverParams: IServerParams) {
  const { sql } = serverParams.services;

  await logic.deleteMachine(params, { sql });
}

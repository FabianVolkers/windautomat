import type { IServerParams } from "../../rpc";
import type { Machine, MachineCreateDTO, MachineID, MachineUpdateDTO } from "./machines.schema";

export async function getMachines(params: Partial<Machine>, serverParams: IServerParams) {
  const { getMachines } = serverParams.modules;

  const machines = await getMachines(params);

  return machines;
}

export async function updateMachine(params: MachineUpdateDTO, serverParams: IServerParams) {
  const { updateMachine } = serverParams.modules;

  const machine = await updateMachine(params);

  return machine;
}

export async function createMachine(params: MachineCreateDTO, serverParams: IServerParams) {
  const { createMachine } = serverParams.modules;

  const machine = await createMachine(params);

  return machine;
}

export async function deleteMachine(params: MachineID, serverParams: IServerParams) {
  const { deleteMachine } = serverParams.modules;

  await deleteMachine(params);
}

import type { IServerParams } from "../../rpc";
import type {
  Machine,
  MachineCreateDTO,
  MachineDeleteDTO,
  MachineGetManyDTO,
  MachineGetOneDTO,
  MachineUpdateDTO
} from "./machines.schema";

export async function getMachine(params: MachineGetOneDTO, serverParams: IServerParams) {
  const { getMachine } = serverParams.modules;

  const machine = await getMachine(params);

  return machine;
}

export async function getMachines(params: MachineGetManyDTO, serverParams: IServerParams) {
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

export async function deleteMachine(params: MachineDeleteDTO, serverParams: IServerParams) {
  const { deleteMachine } = serverParams.modules;

  await deleteMachine(params);
}

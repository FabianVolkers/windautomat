import type {
  HypervisorCreateDTO,
  HypervisorDeleteDTO,
  HypervisorGetManyDTO,
  HypervisorGetOneDTO,
  HypervisorUpdateDTO
} from "./hypervisors.schema";
import type { IServerParams } from "../../rpc";

export async function getHypervisor(params: HypervisorGetOneDTO, serverParams: IServerParams) {
  const { getHypervisors } = serverParams.modules;
  const [hypervisor] = await getHypervisors(params);

  return hypervisor;
}

export async function getHypervisors(params: HypervisorGetManyDTO, serverParams: IServerParams) {
  const { getHypervisors } = serverParams.modules;
  const hypervisors = await getHypervisors(params);

  return hypervisors;
}

export async function createHypervisor(params: HypervisorCreateDTO, serverParams: IServerParams) {
  const { createHypervisor } = serverParams.modules;

  const hypervisor = await createHypervisor(params);

  return hypervisor;
}

export async function updateHypervisor(params: HypervisorUpdateDTO, serverParams: IServerParams) {
  const { updateHypervisor } = serverParams.modules;

  const hypervisor = await updateHypervisor(params);

  return hypervisor;
}

export async function deleteHypervisor(params: HypervisorDeleteDTO, serverParams: IServerParams) {
  const { deleteHypervisor } = serverParams.modules;

  await deleteHypervisor(params);
}

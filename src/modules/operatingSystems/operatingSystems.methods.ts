import type { IServerParams } from "../../rpc";
import type {
  OperatingSystemCreateDTO,
  OperatingSystemDeleteDTO,
  OperatingSystemGetMultiDTO,
  OperatingSystemGetOneDTO,
  OperatingSystemUpdateDTO
} from "./operatingSystems.schema";

export async function getOperatingSystems(params: OperatingSystemGetMultiDTO, serverParams: IServerParams) {
  const { getOperatingSystems } = serverParams.modules;

  const operatingSystems = await getOperatingSystems(params);

  return operatingSystems;
}

export async function getOperatingSystem(params: OperatingSystemGetOneDTO, serverParams: IServerParams) {
  const { getOperatingSystems } = serverParams.modules;

  const [operatingSystem] = await getOperatingSystems(params);

  return operatingSystem;
}

export async function createOperatingSystem(params: OperatingSystemCreateDTO, serverParams: IServerParams) {
  const { createOperatingSystem } = serverParams.modules;

  const application = await createOperatingSystem(params);

  return application;
}

export async function deleteOperatingSystem(params: OperatingSystemDeleteDTO, serverParams: IServerParams) {
  const { deleteOperatingSystem } = serverParams.modules;

  return await deleteOperatingSystem(params);
}

export async function updateOperatingSystem(params: OperatingSystemUpdateDTO, serverParams: IServerParams) {
  const { updateOperatingSystem } = serverParams.modules;

  return await updateOperatingSystem(params);
}

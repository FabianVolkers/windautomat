import type { IServerParams } from "../../rpc";
import type {
  Application,
  ApplicationCreateDTO,
  ApplicationID,
  ApplicationUpdateDTO
} from "./applications.schema";

export async function getApplications(params: Partial<Application>, serverParams: IServerParams) {
  const { getApplications } = serverParams.modules;

  const applications = await getApplications(params);

  return applications;
}

export async function getApplication(params: ApplicationID, serverParams: IServerParams) {
  const { getApplications } = serverParams.modules;

  const application = await getApplications(params);

  return application;
}

export async function createApplication(params: ApplicationCreateDTO, serverParams: IServerParams) {
  const { createApplication } = serverParams.modules;

  const application = await createApplication(params);

  return application;
}

export async function deleteApplication(params: ApplicationID, serverParams: IServerParams) {
  const { deleteApplication } = serverParams.modules;

  await deleteApplication(params);
}

export async function updateApplication(params: ApplicationUpdateDTO, serverParams: IServerParams) {
  const { updateApplication } = serverParams.modules;

  await updateApplication(params);
}

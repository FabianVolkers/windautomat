import type { IServerParams } from "../../rpc";
import type { ApplicationCreateDTO } from "./applications.schema";

export async function getApplications(params: {}, serverParams: IServerParams) {
  const { getApplications } = serverParams.modules;

  const applications = await getApplications(params);

  return applications;
}

export async function getApplication(params: { id: string }, serverParams: IServerParams) {
  const { getApplication } = serverParams.modules;

  const application = await getApplication(params);

  return application;
}

export async function createApplication(params: ApplicationCreateDTO, serverParams: IServerParams) {
  const { createApplication } = serverParams.modules;

  const application = await createApplication(params);

  return application;
}

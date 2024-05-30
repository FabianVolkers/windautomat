import type { IServerParams } from "../../rpc";
import * as logic from "./applications.logic";
import type { ApplicationCreateDTO } from "./applications.schema";

export async function getApplications(params: {}, serverParams: IServerParams) {
  const { sql } = serverParams.services;

  const applications = await logic.getApplications(params, { sql });

  return applications;
}

export async function getApplication(params: { id: string }, serverParams: IServerParams) {
  const { sql } = serverParams.services;

  const application = await logic.getApplication(params, { sql });

  return application;
}

export async function createApplication(params: ApplicationCreateDTO, serverParams: IServerParams) {
  const { sql } = serverParams.services;

  const application = await logic.createApplication(params, { sql });

  return application;
}

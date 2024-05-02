import type { IServerParams } from "../../rpc";
import type { OperatingSystem } from "./operatingSystems.schema";

async function getOperatingSystems(params: {}, serverParams: IServerParams) {
  const { sql } = serverParams.services;

  const operatingSystems = await sql<OperatingSystem[]>`
    SELECT
      *
    FROM
      operating_systems;
  `;

  return operatingSystems;
}

async function getOperatingSystem(params: { id: string }, serverParams: IServerParams) {
  const { sql } = serverParams.services;

  const [operatingSystem] = await sql<OperatingSystem[]>`
    SELECT
      *
    FROM
      operating_systems
    WHERE
      operating_systems.id = ${params.id};
  `;

  return operatingSystem;
}

export const operatingSystemMethods = {
  getOperatingSystems,
  getOperatingSystem
};

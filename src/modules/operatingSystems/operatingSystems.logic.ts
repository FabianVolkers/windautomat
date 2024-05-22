import { sql } from "../../db/sql";
import type { OperatingSystem } from "./operatingSystems.schema";

export async function getOperatingSystems(params: {}, services = { sql }) {
  const { sql } = services;

  const operatingSystems = await sql<OperatingSystem[]>`
    SELECT
      *
    FROM
      operating_systems;
  `;

  return operatingSystems;
}

export async function getOperatingSystem(params: { id: string }, services = { sql }) {
  const { sql } = services;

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

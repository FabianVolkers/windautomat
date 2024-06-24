import { sql } from "../../db/sql";
import { sqlAnd, sqlQueryParams } from "../../helpers/db";
import type {
  Hypervisor,
  HypervisorCreateDTO,
  HypervisorDB,
  HypervisorUpdateDTO
} from "./hypervisors.schema";

export async function getHypervisor(params: { id: Hypervisor["id"] }, services = { getHypervisors }) {
  const { getHypervisors } = services;

  const [hypervisor] = await getHypervisors(params);

  return hypervisor;
}

export async function getHypervisors(params?: Partial<Hypervisor>, services = { sql }) {
  const { sql } = services;

  const queryParams = sqlQueryParams(params);

  const hypervisors = await sql<Hypervisor[]>`
    SELECT
      *
    FROM
      windautomat.hypervisors ${queryParams.length > 0
      ? sql`
          WHERE
            ${sqlAnd(queryParams)}
        `
      : sql``};
  `;

  return hypervisors as Hypervisor[];
}

export async function createHypervisor(params: HypervisorCreateDTO, services = { sql }) {
  const { sql } = services;

  const [hypervisor] = await sql<HypervisorDB[]>`
    INSERT INTO
      windautomat.hypervisors ${sql(params)}
    RETURNING
      *;
  `;

  return hypervisor;
}

export async function updateHypervisor(params: HypervisorUpdateDTO, services = { sql }) {
  const { sql } = services;

  const [hypervisor] = await sql<HypervisorDB[]>`
    UPDATE windautomat.hypervisors
    SET
      ${sql(params)}
    WHERE
      id = ${params.id}
    RETURNING
      *;
  `;

  return hypervisor;
}

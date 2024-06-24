import { sql } from "../../db/sql";
import { sqlAnd, sqlQueryParams } from "../../helpers/db";
import type { Hypervisor } from "./hypervisors.schema";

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

import { getSecret, resolveSecrets } from "../../bitwarden";
import { sql } from "../../db/sql";
import { sqlAnd, sqlQueryParams } from "../../helpers/db";
import { logger } from "../../logger";
import type {
  Hypervisor,
  HypervisorCreateDTO,
  HypervisorDB,
  HypervisorDeleteDTO,
  HypervisorGetDTO,
  HypervisorUpdateDTO
} from "./hypervisors.schema";

export async function getHypervisor(params: HypervisorGetDTO, services = { getHypervisors }) {
  const { getHypervisors } = services;

  const [hv] = await getHypervisors(params);

  //   const pve_secret = await getSecret(hv.pve_secret__bitwarden_secret_id);

  //   if (!pve_secret) {
  //     logger.error(`pve secret not found in bitwarden`);
  //     return;
  //   }

  const hypervisor = (await resolveSecrets(hv)) as Hypervisor;
  return hypervisor;
}

export async function getHypervisors(params?: Partial<Hypervisor>, services = { sql }) {
  const { sql } = services;

  const queryParams = sqlQueryParams(params);

  const hypervisors = await sql<HypervisorDB[]>`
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

  return hypervisors as HypervisorDB[];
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

export async function deleteHypervisor(params: HypervisorDeleteDTO, services = { sql }) {
  const { sql } = services;

  await sql`
    DELETE FROM windautomat.hypervisors
    WHERE
      id = ${params.id}
  `;
}

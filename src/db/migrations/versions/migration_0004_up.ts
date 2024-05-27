import { sql } from "../../sql";

export async function migration_0003_up() {
  await sql`
    ALTER TABLE windautomat.deployments
    ADD COLUMN application_update_available BOOLEAN DEFAULT FALSE;
  `;
  await sql`
    ALTER TABLE windautomat.deployments
    ADD COLUMN operating_system_update_available BOOLEAN DEFAULT FALSE;
  `;
}

import { sql } from "../../sql";

export async function migration_0004_up() {
  await sql`
    ALTER TABLE windautomat.deployments
    ADD COLUMN application_update_available BOOLEAN DEFAULT FALSE;
  `;
  await sql`
    ALTER TABLE windautomat.machines
    ADD COLUMN operating_system_update_available BOOLEAN DEFAULT FALSE;
  `;

  await sql`
    INSERT INTO
      windautomat.migrations
    VALUES
      (4, TRUE)
  `;
}

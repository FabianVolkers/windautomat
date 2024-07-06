import { sql } from "../../sql";

export async function migration_0007_up() {
  await sql`
    ALTER TABLE windautomat.machines
    ADD COLUMN last_update_check TIMESTAMP WITH TIME ZONE,
    ADD COLUMN last_update TIMESTAMP WITH TIME ZONE;
  `;
  await sql`
    ALTER TABLE windautomat.deployments
    ADD COLUMN last_update_check TIMESTAMP WITH TIME ZONE,
    ADD COLUMN last_update TIMESTAMP WITH TIME ZONE;
  `;

  await sql`
    INSERT INTO
      windautomat.migrations
    VALUES
      (7);
  `;
}

import { sql } from "../../sql";

export async function migration_0009_up() {
  await sql`
    ALTER TABLE windautomat.machines
    DROP COLUMN last_update_check,
    DROP COLUMN last_update;
  `;
  // await sql`
  //   ALTER TABLE windautomat.deployments
  //   DROP COLUMN last_update_check,
  //   DROP COLUMN last_update;
  // `;

  await sql`
    INSERT INTO
      windautomat.migrations
    VALUES
      (9);
  `;
}

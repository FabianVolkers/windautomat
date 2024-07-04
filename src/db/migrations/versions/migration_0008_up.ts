import { sql } from "../../sql";

export async function migration_0008_up() {
  await sql`
    ALTER TABLE windautomat.tasks
    ALTER COLUMN deployment_id
    DROP NOT NULL,
    ALTER COLUMN machine_id
    DROP NOT NULL;
  `;

  await sql`
    INSERT INTO
      windautomat.migrations
    VALUES
      (8);
  `;
}

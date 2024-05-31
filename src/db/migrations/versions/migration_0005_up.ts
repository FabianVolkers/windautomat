import { sql } from "../../sql";

export async function migration_0005_up() {
  await sql`
    ALTER TABLE windautomat.migrations
    DROP COLUMN applied;
  `;

  await sql`
    INSERT INTO
      windautomat.migrations
    VALUES
      (5);
  `;
}

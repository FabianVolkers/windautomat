import { sql } from "../../sql";

export async function migration_0008_up() {
  await sql`
    ALTER TABLE windautomat.tasks
    ALTER COLUMN deployment_id
    DROP NOT NULL
  `;

  await sql`
    CREATE
    OR REPLACE TRIGGER notify_tasks
    AFTER INSERT
    OR
    UPDATE OF status ON windautomat.tasks FOR EACH ROW
    EXECUTE FUNCTION notify_trigger ('id', 'status', 'machine_id');
  `;

  await sql`
    INSERT INTO
      windautomat.migrations
    VALUES
      (8);
  `;
}

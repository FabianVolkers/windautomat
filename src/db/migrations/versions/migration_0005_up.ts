import { sql } from "../../sql";

export async function migration_0005_up() {
  await sql`
    ALTER TYPE status
    ADD VALUE 'skipped'
    AFTER 'failed';
  `;
  await sql`
    CREATE
    OR REPLACE FUNCTION SKIP_DEPENDENT_TASKS () RETURNS TRIGGER AS $trigger$
    BEGIN
      UPDATE windautomat.tasks SET status = 'skipped' WHERE needs_task = NEW.id;
      RETURN NEW;
      END;
        $trigger$ LANGUAGE PLPGSQL;
  `;

  await sql`
    CREATE
    OR REPLACE TRIGGER SKIP_DEPENDENT_TASKS
    AFTER
    UPDATE OF STATUS ON WINDAUTOMAT.TASKS FOR EACH ROW WHEN (
      NEW.STATUS = 'failed'
      OR NEW.STATUS = 'skipped'
    )
    EXECUTE FUNCTION SKIP_DEPENDENT_TASKS ();
  `;

  await sql`
    CREATE
    OR REPLACE TRIGGER notify_tasks
    AFTER INSERT
    OR
    UPDATE OF status ON windautomat.tasks FOR EACH ROW WHEN (
      NEW.STATUS = 'scheduled'
      OR NEW.STATUS = 'success'
      OR NEW.STATUS = 'failed'
    )
    EXECUTE FUNCTION notify_trigger ('id', 'status', 'machine_id', 'options');
  `;

  await sql`
    INSERT INTO
      windautomat.migrations
    VALUES
      (5);
  `;
}

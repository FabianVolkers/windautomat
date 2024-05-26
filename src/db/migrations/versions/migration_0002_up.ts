import { sql } from "../../sql";

export async function migration_0002_up() {
  await sql`
    CREATE TABLE IF NOT EXISTS windautomat.tmux_sessions (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid (),
      machine_id UUID REFERENCES windautomat.machines (id)
    );
  `;

  await sql`CREATE TYPE status AS ENUM('scheduled', 'running', 'success', 'failed')`;
  await sql`CREATE TYPE update_target AS ENUM('application', 'operating_system')`;

  await sql`
    CREATE TABLE IF NOT EXISTS windautomat.tasks (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid (),
      needs_task UUID REFERENCES windautomat.tasks (id),
      machine_id UUID NOT NULL REFERENCES windautomat.machines (id),
      deployment_id UUID NOT NULL REFERENCES windautomat.deployments (id),
      options JSONB,
      status status NOT NULL DEFAULT 'scheduled',
      scheduled_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
      finished_at TIMESTAMP WITH TIME ZONE
    );
  `;

  // tasks
  // EXCLUDE USING gist (
  //   machine_id WITH =, status WITH =
  // ) WHERE status="running"

  await sql`
    CREATE UNIQUE INDEX tasks_machine_id_status_running_key ON windautomat.tasks (machine_id, status)
    WHERE
      status = 'running';
  `;

  // https://gist.github.com/colophonemes/9701b906c5be572a40a84b08f4d2fa4e
  await sql`
    CREATE
    OR REPLACE FUNCTION notify_trigger () RETURNS trigger AS $trigger$
    DECLARE
      rec RECORD;
      payload TEXT;
      column_name TEXT;
      column_value TEXT;
      payload_items TEXT[];
    BEGIN
      -- Set record row depending on operation
      CASE TG_OP
      WHEN 'INSERT', 'UPDATE' THEN
         rec := NEW;
      WHEN 'DELETE' THEN
         rec := OLD;
      ELSE
         RAISE EXCEPTION 'Unknown TG_OP: "%". Should not occur!', TG_OP;
      END CASE;

      -- Get required fields
      FOREACH column_name IN ARRAY TG_ARGV LOOP
        EXECUTE format('SELECT $1.%I::TEXT', column_name)
        INTO column_value
        USING rec;
        payload_items := array_append(payload_items, '"' || replace(column_name, '"', '"') || '":"' || replace(column_value, '"', '"') || '"');
      END LOOP;

      -- Build the payload
      payload := ''
                  || '{'
                  || '"timestamp":"' || CURRENT_TIMESTAMP                    || '",'
                  || '"operation":"' || TG_OP                                || '",'
                  || '"schema":"'    || TG_TABLE_SCHEMA                      || '",'
                  || '"table":"'     || TG_TABLE_NAME                        || '",'
                  || '"data":{'      || array_to_string(payload_items, ',')  || '}'
                  || '}';

      -- Notify the channel
      PERFORM pg_notify('tasks', payload);

      RETURN rec;
    END;
    $trigger$ LANGUAGE plpgsql;
  `;

  await sql`
    CREATE
    OR REPLACE TRIGGER notify_tasks
    AFTER INSERT
    OR
    UPDATE OF status ON windautomat.tasks FOR EACH ROW
    EXECUTE FUNCTION notify_trigger ('id', 'status', 'machine_id', 'options');
  `;

  await sql`
    CREATE
    OR REPLACE FUNCTION SET_TASK_FINISHED_TIME () RETURNS TRIGGER AS $trigger$
    BEGIN
      UPDATE windautomat.tasks SET finished_at = now() WHERE id = NEW.id;
      RETURN NEW;
      END;
        $trigger$ LANGUAGE PLPGSQL;
  `;

  await sql`
    CREATE
    OR REPLACE TRIGGER TASK_FINISHED_TIME
    AFTER
    UPDATE OF STATUS ON WINDAUTOMAT.TASKS FOR EACH ROW WHEN (
      NEW.STATUS = 'failed'
      OR NEW.STATUS = 'success'
    )
    EXECUTE FUNCTION SET_TASK_FINISHED_TIME ();
  `;

  await sql`
    ALTER TABLE windautomat.applications
    ADD COLUMN module_name VARCHAR(128) NOT NULL DEFAULT 'undefined';
  `;

  await sql`
    ALTER TABLE windautomat.applications
    ALTER COLUMN module_name
    DROP DEFAULT;
  `;

  await sql`
    ALTER TABLE windautomat.operating_systems
    ADD COLUMN module_name VARCHAR(128) NOT NULL DEFAULT 'undefined';
  `;

  await sql`
    ALTER TABLE windautomat.operating_systems
    ALTER COLUMN module_name
    DROP DEFAULT;
  `;
}

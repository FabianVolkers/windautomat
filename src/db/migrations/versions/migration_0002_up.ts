import { sql } from "../../sql";

export async function migration_0002_up() {
  await sql`
    CREATE TABLE windautomat.tmux_sessions (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid (),
      machine_id UUID REFERENCES windautomat.machines (id)
    );
  `;

  await sql`CREATE TABLE windautomat.commands (name VARCHAR(128) PRIMARY KEY DEFAULT 'command');`;

  await sql`
    INSERT INTO
      windautomat.commands
    VALUES
      ('checkForUpdate'),
      ('performUpdate'),
      ('createBackup'),
      ('restoreBackup');
  `;

  await sql`CREATE TYPE status AS ENUM('scheduled', 'running', 'success', 'failed')`;
  await sql`CREATE TYPE update_target AS ENUM('application', 'operating_system')`;

  await sql`
    CREATE TABLE windautomat.tasks (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid (),
      needs_task UUID REFERENCES windautomat.tasks (id),
      machine_id UUID REFERENCES windautomat.machines (id),
      command VARCHAR(128) REFERENCES windautomat.commands (name),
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
    EXECUTE FUNCTION notify_trigger ('id', 'status', 'machine_id');
  `;
}

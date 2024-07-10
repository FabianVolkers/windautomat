import { sql } from "../../sql";

export async function migration_0009_up() {
  await sql`
    CREATE
    OR REPLACE FUNCTION get_latest_task_timestamp (
      machine_id UUID,
      target_id UUID,
      cmd varchar,
      target_col_name varchar
    ) RETURNS TIMESTAMP WITH TIME ZONE IMMUTABLE RETURNS NULL ON NULL INPUT AS $$
    declare last_timestamp timestamp with time zone;
    begin
    execute format('SELECT
    finished_at
    FROM
    WINDAUTOMAT.TASKS,
    jsonb_to_record(tasks.options) AS options(command varchar, operating_system_id uuid, deployment_id uuid, tmux_session_id varchar)
    WHERE
    MACHINE_ID = $1
    AND options.%I = $2
    AND STATUS = ''success''
    AND options.command = $3
    ORDER BY finished_at DESC LIMIT 1', target_col_name)
    using machine_id, target_id, cmd
    into last_timestamp;
    return last_timestamp;
    end;
    $$ LANGUAGE plpgsql;
  `;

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

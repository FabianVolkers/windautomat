import { sql } from "../../sql";

export async function migration_0009_up() {
  await sql`
    CREATE
    OR REPLACE FUNCTION get_latest_task_timestamp (machine_id UUID, os_id UUID, cmd varchar) RETURNS TIMESTAMP WITH TIME ZONE LANGUAGE SQL IMMUTABLE RETURNS NULL ON NULL INPUT RETURN (
      SELECT
        finished_at
      FROM
        WINDAUTOMAT.TASKS,
        jsonb_to_record(tasks.options) AS options (
          command varchar,
          operating_system_id UUID,
          tmux_session_id varchar
        )
      WHERE
        MACHINE_ID = machine_id
        AND options.operating_system_id = os_id
        AND STATUS = 'success'
        AND options.command = cmd
      ORDER BY
        finished_at DESC
      LIMIT
        1
    );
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

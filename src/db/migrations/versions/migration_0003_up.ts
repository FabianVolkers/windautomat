import { sql } from "../../sql";

export async function migration_0003_up() {
  await sql`
    ALTER TABLE windautomat.tmux_sessions
    ADD COLUMN active BOOLEAN NOT NULL DEFAULT FALSE;
  `;

  await sql`
    ALTER TABLE windautomat.tmux_sessions
    ALTER COLUMN active
    SET DEFAULT TRUE;
  `;

  await sql`
    CREATE TABLE windautomat.migrations (
      id INTEGER PRIMARY KEY,
      applied BOOLEAN DEFAULT FALSE
    );
  `;

  await sql`
    INSERT INTO
      windautomat.migrations
    VALUES
      (1, TRUE),
      (2, TRUE),
      (3, TRUE);
  `;
}

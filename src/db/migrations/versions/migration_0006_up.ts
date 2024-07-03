import { sql } from "../../sql";

export async function migration_0006_up() {
  await sql`
    ALTER TABLE windautomat.machines
    DROP COLUMN ssh_private_key_password__bitwarden_secret_id;
  `;
  await sql`
    ALTER TABLE windautomat.machines
    DROP COLUMN sudo_password__bitwarden_secret_id;
  `;

  await sql`
    INSERT INTO
      windautomat.migrations
    VALUES
      (6);
  `;
}

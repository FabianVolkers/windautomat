import { sql } from "../../sql";

export async function migration_0001_up() {
  await sql` CREATE TABLE windautomat.config_tables (name varchar(32) PRIMARY KEY); `;

  await sql`
    CREATE TABLE windautomat.applications (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid (),
      name VARCHAR(80),
      version_available VARCHAR(80),
      config_table VARCHAR(32) REFERENCES windautomat.config_tables (name),
      includes_os_upgrade BOOLEAN DEFAULT FALSE
    );
  `;

  await sql`
    CREATE TABLE windautomat.operating_systems (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid (),
      name VARCHAR(36) NOT NULL,
      version_available VARCHAR(36)
    );
  `;

  await sql`
    CREATE TABLE windautomat.hypervisors (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid (),
      FQDN VARCHAR(128) NOT NULL,
      node_name VARCHAR(128) NOT NULL,
      pve_token_id VARCHAR(64),
      pve_secret__bitwarden_secret_id UUID,
      pve_backup_storage VARCHAR(128),
      pve_storage_pool VARCHAR(128)
    );
  `;

  await sql`
    DO $$ BEGIN
    IF to_regtype('windautomat.machine_type') IS NULL THEN
    CREATE TYPE machine_type AS ENUM('virtual', 'baremetal');
    END IF;
    END $$;
  `;

  await sql`
    CREATE TABLE windautomat.machines (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid (),
      type machine_type NOT NULL,
      operating_system_id UUID REFERENCES windautomat.operating_systems (id),
      FQDN VARCHAR(128),
      ssh_private_key__bitwarden_secret_id UUID,
      ssh_private_key_password__bitwarden_secret_id UUID,
      sudo_password__bitwarden_secret_id UUID
    );
  `;

  await sql`
    CREATE TABLE windautomat.virtual_machine_details (
      id INTEGER PRIMARY KEY,
      hypervisor_id UUID REFERENCES windautomat.hypervisors (id),
      machine_id UUID REFERENCES windautomat.machines (id)
    );
  `;

  await sql`
    CREATE TABLE windautomat.deployments (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid (),
      application_id UUID REFERENCES windautomat.applications (id),
      version_installed VARCHAR(32),
      auto_update BOOLEAN DEFAULT FALSE,
      machine_id UUID REFERENCES windautomat.machines (id)
    );
  `;

  await sql`
    CREATE TABLE windautomat.config_opnsense (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid (),
      deployment_id UUID REFERENCES windautomat.deployments (id),
      url VARCHAR(128),
      api_key__bitwarden_secret_id UUID,
      api_secret__bitwarden_secret_id UUID
    );
  `;
}

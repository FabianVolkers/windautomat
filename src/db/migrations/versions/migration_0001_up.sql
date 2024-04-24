-- CREATE SCHEMA IF NOT EXISTS AUTHORIZATION windautomat;

DO $$ BEGIN
    IF to_regtype('windautomat.config_table') IS NULL THEN
        CREATE TYPE windautomat.config_table AS ENUM ('config_opnsense', 'config_debian', 'config_nixos' );
    END IF;
END $$;

-- CREATE TYPE IF NOT EXISTS windautomat.config_table AS ENUM ('config_opnsense', 'config_debian', 'config_nixos' );

CREATE TABLE IF NOT EXISTS windautomat.services(
    id VARCHAR(36) PRIMARY KEY,
    name VARCHAR(80) UNIQUE NOT NULL,
    version_available TEXT NOT NULL,
    config_table config_table
);

CREATE TABLE IF NOT EXISTS windautomat.instances(
    id VARCHAR(36) PRIMARY KEY,
    name VARCHAR(80) UNIQUE NOT NULL,
    version_installed TEXT NOT NULL,
    auto_update BOOLEAN NOT NULL DEFAULT false,
    service_id VARCHAR(36) NOT NULL,
    FOREIGN KEY (service_id) REFERENCES services(id)
);

/* Hosted Services */

CREATE TABLE IF NOT EXISTS windautomat.config_opnsense(
    instance_id VARCHAR(36) PRIMARY KEY,
    FOREIGN KEY (instance_id) REFERENCES instances(id),
    url VARCHAR UNIQUE NOT NULL,
    bitwarden_secret_api_key VARCHAR(36) UNIQUE NOT NULL,
    bitwarden_secret_api_secret VARCHAR(36) UNIQUE NOT NULL
);


/* Operating Systems */

CREATE TABLE IF NOT EXISTS windautomat.config_debian(
    instance_id VARCHAR(36) PRIMARY KEY,
    FOREIGN KEY (instance_id) REFERENCES instances(id)
);

CREATE TABLE IF NOT EXISTS windautomat.config_nixos(
    instance_id VARCHAR(36) PRIMARY KEY,
    FOREIGN KEY (instance_id) REFERENCES instances(id)
);
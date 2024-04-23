DO $$ BEGIN
    IF EXISTS 
        ( SELECT 1 
        FROM information_schema.tables
        WHERE table_schema = 'windautomat'
        AND table_name = 'deployments'
        )
    THEN
        DROP TABLE IF EXISTS windautomat.instances;
    END IF;
END $$;

ALTER TABLE IF EXISTS windautomat.instances RENAME TO deployments;

DO $$ BEGIN
    IF EXISTS 
        ( SELECT 1 
        FROM information_schema.tables
        WHERE table_schema = 'windautomat'
        AND table_name = 'applications'
        )
    THEN
        DROP TABLE IF EXISTS windautomat.services;
    END IF;
END $$;

ALTER TABLE IF EXISTS windautomat.services RENAME TO applications;

ALTER TABLE windautomat.applications ADD COLUMN  IF NOT EXISTS includes_os_upgrade BOOLEAN;

CREATE TABLE IF NOT EXISTS windautomat.operating_systems(
    id VARCHAR(36) PRIMARY KEY,
    name VARCHAR(80),
    version_available TEXT NOT NULL
);


ALTER TABLE windautomat.deployments ADD COLUMN IF NOT EXISTS operating_system_id VARCHAR(36);

DO $$ BEGIN
    IF NOT EXISTS (
        SELECT constraint_name
        FROM information_schema.constraint_column_usage
        WHERE constraint_name = 'fk_operating_system_id'
        )
    THEN
        ALTER TABLE windautomat.deployments 
            ADD CONSTRAINT fk_operating_system_id FOREIGN KEY (operating_system_id) 
            REFERENCES windautomat.operating_systems(id);
    END IF;
END $$;

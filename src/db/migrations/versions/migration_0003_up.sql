CREATE OR REPLACE FUNCTION "windautomat".columnExists(tname text, cname text)
	RETURNS boolean
	LANGUAGE sql
	STABLE STRICT
	AS $BODY$
	SELECT EXISTS(
	SELECT NULL FROM information_schema.columns
	WHERE table_name = tname
	AND column_name = cname
	AND table_schema = 'windautomat'
	);
$BODY$;

CREATE OR REPLACE PROCEDURE "windautomat".renameColumnIfExists(tname text, cnameold text, cnamenew text)
	LANGUAGE plpgsql
	AS $$
	BEGIN
    IF windautomat.columnExists(tname,cnameold)
    THEN
        EXECUTE FORMAT('ALTER TABLE windautomat.%I RENAME COLUMN %I TO %I;', tname, cnameold, cnamenew);
    END IF;
	END $$;

CREATE OR REPLACE FUNCTION "windautomat".constraintExists(tname text, kname text)
	RETURNS boolean
	LANGUAGE sql
	STABLE STRICT
	AS $BODY$
	SELECT EXISTS(
	SELECT NULL FROM information_schema.table_constraints
	WHERE table_name = tname
	AND constraint_name = kname
	AND table_schema = 'windautomat'
	);
$BODY$;

CREATE OR REPLACE PROCEDURE "windautomat".renameConstraintIfExists(tname text, knameold text, knamenew text)
	LANGUAGE plpgsql
	AS $$
	BEGIN
    IF windautomat.constraintExists(tname,knameold)
    THEN
        EXECUTE FORMAT('ALTER TABLE windautomat.%I RENAME CONSTRAINT %I TO %I;', tname, knameold, knamenew);
    END IF;
	END $$;


CALL windautomat.renameColumnIfExists('deployments', 'service_id', 'application_id');

CALL windautomat.renameKeyIfExists('deployments', 'fk_operating_system_id', 'deployments_operating_system_id_fkey')

CALL windautomat.renameKeyIfExists('applications', 'services_pkey', 'applications_pkey')

-- rename constraint services_name_key to applications_name_key

-- rename constraint instances_pkey to deployments_pkey

-- rename constraint instances_name_key to deployments_name_key

-- rename constraint instances_service_id_fkey to deployments_application_id_fkey


-- rename column bitwarden_secret_api_key to api_key_bitwarden_secret_id
-- rename column bitwarden_secret_api_secret to api_secret_bitwarden_secret_id
-- rename constraint config_opnsense_bitwarden_secret_api_key_key to config_opnsense_api_key_bitwarden_secret_id_key
-- rename constraint config_opnsense_bitwarden_secret_api_secret_key to config_opnsense_api_secret_bitwarden_secret_id_key
-- rename constraint config_opnsense_instance_id_fkey to config_opnsense_deployment_id_fkey
-- rename constraint config_debian_instance_id_fkey to config_debian_deployment_id_fkey
-- rename constraint config_nixos_instance_id_fkey to config_nixos_deployment_id_fkey
CREATE
OR REPLACE FUNCTION "windautomat".columnExists (tname text, cname text) RETURNS boolean LANGUAGE sql STABLE STRICT AS $BODY$
	SELECT EXISTS(
	SELECT NULL FROM information_schema.columns
	WHERE table_name = tname
	AND column_name = cname
	AND table_schema = 'windautomat'
	);
$BODY$;

CREATE
OR REPLACE PROCEDURE "windautomat".renameColumnIfExists (tname text, cnameold text, cnamenew text) LANGUAGE plpgsql AS $$
	BEGIN
    IF windautomat.columnExists(tname,cnameold)
    THEN
        EXECUTE FORMAT('ALTER TABLE windautomat.%I RENAME COLUMN %I TO %I;', tname, cnameold, cnamenew);
    END IF;
	END $$;

CREATE
OR REPLACE FUNCTION "windautomat".constraintExists (tname text, kname text) RETURNS boolean LANGUAGE sql STABLE STRICT AS $BODY$
	SELECT EXISTS(
	SELECT NULL FROM information_schema.table_constraints
	WHERE table_name = tname
	AND constraint_name = kname
	AND table_schema = 'windautomat'
	);
$BODY$;

CREATE
OR REPLACE PROCEDURE "windautomat".renameConstraintIfExists (tname text, knameold text, knamenew text) LANGUAGE plpgsql AS $$
	BEGIN
    IF windautomat.constraintExists(tname,knameold) AND NOT windautomat.constraintExists(tname,knamenew)
    THEN
        EXECUTE FORMAT('ALTER TABLE windautomat.%I RENAME CONSTRAINT %I TO %I;', tname, knameold, knamenew);
    ELSIF windautomat.constraintExists(tname,knameold) THEN
        EXECUTE FORMAT('ALTER TABLE windautomat.%I DROP CONSTRAINT %I;', tname, knameold);
    END IF;
	END $$;

CALL windautomat.renameColumnIfExists ('deployments', 'service_id', 'application_id');

CALL windautomat.renameConstraintIfExists (
  'deployments',
  'fk_operating_system_id',
  'deployments_operating_system_id_fkey'
);

CALL windautomat.renameConstraintIfExists (
  'applications',
  'services_pkey',
  'applications_pkey'
);

CALL windautomat.renameConstraintIfExists (
  'applications',
  'services_pkey',
  'applications_pkey'
);

CALL windautomat.renameConstraintIfExists (
  'applications',
  'services_name_key',
  'applications_name_key'
);

CALL windautomat.renameConstraintIfExists (
  'deployments',
  'instances_pkey',
  'deployments_pkey'
);

CALL windautomat.renameConstraintIfExists (
  'deployments',
  'instances_name_key',
  'deployments_name_key'
);

CALL windautomat.renameConstraintIfExists (
  'deployments',
  'instances_service_id_fkey',
  'deployments_application_id_fkey'
);

CALL windautomat.renameColumnIfExists (
  'config_opnsense',
  'bitwarden_secret_api_key',
  'api_key_bitwarden_secret_id'
);

CALL windautomat.renameColumnIfExists (
  'config_opnsense',
  'bitwarden_secret_api_secret',
  'api_secret_bitwarden_secret_id'
);

CALL windautomat.renameConstraintIfExists (
  'config_opnsense',
  'config_opnsense_bitwarden_secret_api_key_key',
  'config_opnsense_api_key_bitwarden_secret_id_key'
);

CALL windautomat.renameConstraintIfExists (
  'config_opnsense',
  'config_opnsense_bitwarden_secret_api_secret_key',
  'config_opnsense_api_secret_bitwarden_secret_id_key'
);

CALL windautomat.renameConstraintIfExists (
  'config_opnsense',
  'config_opnsense_instance_id_fkey',
  'config_opnsense_deployment_id_fkey'
);

CALL windautomat.renameConstraintIfExists (
  'config_debian',
  'config_debian_instance_id_fkey',
  'config_debian_deployment_id_fkey'
);

CALL windautomat.renameConstraintIfExists (
  'config_nixos',
  'config_nixos_instance_id_fkey',
  'config_nixos_deployment_id_fkey'
);

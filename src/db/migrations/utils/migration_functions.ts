import { config } from "../../../config";
import type { ValidConfig } from "../../../config/config.schema";
import { sql } from "../../sql";

export async function migration_functions() {
  await sql`
    CREATE
    OR REPLACE FUNCTION windautomat.columnexists (tname text, cname text) RETURNS boolean LANGUAGE 'sql' COST 100 STABLE STRICT PARALLEL UNSAFE AS $BODY$
        SELECT EXISTS(
        SELECT NULL FROM information_schema.columns
        WHERE table_name = tname
        AND column_name = cname
        AND table_schema = 'windautomat'
        );
    $BODY$;
  `;

  await sql`
    ALTER FUNCTION windautomat.columnexists (text, text) OWNER TO ${sql(
      (config as ValidConfig).POSTGRES_USER
    )};
  `;

  await sql`
    CREATE
    OR REPLACE FUNCTION windautomat.constraintexists (tname text, kname text) RETURNS boolean LANGUAGE 'sql' COST 100 STABLE STRICT PARALLEL UNSAFE AS $BODY$
    SELECT EXISTS(
    SELECT NULL FROM information_schema.table_constraints
    WHERE table_name = tname
    AND constraint_name = kname
    AND table_schema = 'windautomat'
    );
    $BODY$;
  `;

  await sql`
    CREATE
    OR REPLACE PROCEDURE windautomat.renamecolumnifexists (IN tname text, IN cnameold text, IN cnamenew text) LANGUAGE 'plpgsql' AS $BODY$
        BEGIN
        IF windautomat.columnExists(tname,cnameold)
        THEN
            EXECUTE FORMAT('ALTER TABLE windautomat.%I RENAME COLUMN %I TO %I;', tname, cnameold, cnamenew);
        END IF;
        END
    $BODY$;
  `;

  await sql`
    ALTER PROCEDURE windautomat.renamecolumnifexists (text, text, text) OWNER TO ${sql(
      (config as ValidConfig).POSTGRES_USER
    )};
  `;

  await sql`
    CREATE
    OR REPLACE PROCEDURE windautomat.renameconstraintifexists (IN tname text, IN knameold text, IN knamenew text) LANGUAGE 'plpgsql' AS $BODY$
        BEGIN
        IF windautomat.constraintExists(tname,knameold) AND NOT windautomat.constraintExists(tname,knamenew)
        THEN
            EXECUTE FORMAT('ALTER TABLE windautomat.%I RENAME CONSTRAINT %I TO %I;', tname, knameold, knamenew);
        ELSIF windautomat.constraintExists(tname,knameold) THEN
            EXECUTE FORMAT('ALTER TABLE windautomat.%I DROP CONSTRAINT %I;', tname, knameold);
        END IF;
        END
    $BODY$;
  `;

  await sql`
    ALTER PROCEDURE windautomat.renameconstraintifexists (text, text, text) OWNER TO ${sql(
      (config as ValidConfig).POSTGRES_USER
    )};
  `;
}

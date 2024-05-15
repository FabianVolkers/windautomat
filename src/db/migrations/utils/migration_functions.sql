-- FUNCTION: windautomat.columnexists(text, text)
-- DROP FUNCTION IF EXISTS windautomat.columnexists(text, text);
CREATE
OR REPLACE FUNCTION windautomat.columnexists (tname text, cname text) RETURNS boolean LANGUAGE 'sql' COST 100 STABLE STRICT PARALLEL UNSAFE AS $BODY$
	SELECT EXISTS(
	SELECT NULL FROM information_schema.columns
	WHERE table_name = tname
	AND column_name = cname
	AND table_schema = 'windautomat'
	);
$BODY$;

ALTER FUNCTION windautomat.columnexists (text, text) OWNER TO windautomat;

-- FUNCTION: windautomat.constraintexists(text, text)
-- DROP FUNCTION IF EXISTS windautomat.constraintexists(text, text);
CREATE
OR REPLACE FUNCTION windautomat.constraintexists (tname text, kname text) RETURNS boolean LANGUAGE 'sql' COST 100 STABLE STRICT PARALLEL UNSAFE AS $BODY$
	SELECT EXISTS(
	SELECT NULL FROM information_schema.table_constraints
	WHERE table_name = tname
	AND constraint_name = kname
	AND table_schema = 'windautomat'
	);
$BODY$;

ALTER FUNCTION windautomat.constraintexists (text, text) OWNER TO windautomat;

-- PROCEDURE: windautomat.renamecolumnifexists(text, text, text)
-- DROP PROCEDURE IF EXISTS windautomat.renamecolumnifexists(text, text, text);
CREATE
OR REPLACE PROCEDURE windautomat.renamecolumnifexists (IN tname text, IN cnameold text, IN cnamenew text) LANGUAGE 'plpgsql' AS $BODY$
	BEGIN
    IF windautomat.columnExists(tname,cnameold)
    THEN
        EXECUTE FORMAT('ALTER TABLE windautomat.%I RENAME COLUMN %I TO %I;', tname, cnameold, cnamenew);
    END IF;
	END 
$BODY$;

ALTER PROCEDURE windautomat.renamecolumnifexists (text, text, text) OWNER TO windautomat;

-- PROCEDURE: windautomat.renameconstraintifexists(text, text, text)
-- DROP PROCEDURE IF EXISTS windautomat.renameconstraintifexists(text, text, text);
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

ALTER PROCEDURE windautomat.renameconstraintifexists (text, text, text) OWNER TO windautomat;

ALTER TABLE windautomat.deployments
DROP CONSTRAINT fk_operating_system_id;

ALTER TABLE windautomat.deployments
DROP COLUMN operating_system_id;

ALTER TABLE windautomat.deployments
RENAME TO instances;

DROP TABLE windautomat.operating_systems;

ALTER TABLE windautomat.applications
DROP COLUMN includes_os_upgrade;

ALTER TABLE windautomat.applications
RENAME TO services;

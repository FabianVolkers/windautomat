INSERT INTO
  windautomat.applications
VALUES
  (
    '3d502705-03b4-4b02-a90a-294c420b0be7',
    'pfsense',
    'v3.0.1',
    'config_opnsense',
    TRUE
  );

INSERT INTO
  windautomat.operating_systems
VALUES
  (
    '86ddba7a-2373-4110-b5ae-fa53139061a2',
    'debian',
    'v12'
  );

INSERT INTO
  windautomat.deployments
VALUES
  (
    '50b5ce90-83d9-4afb-81c5-47d9b32c733f',
    'opnsense.ber',
    'v2.0.0',
    FALSE,
    '2814de17-f2bf-46b7-99e8-f8b7f1855910',
    '86ddba7a-2373-4110-b5ae-fa53139061a2'
  );

INSERT INTO
  windautomat.config_tables
VALUES
  ('config_tactical_rmm');

INSERT INTO
  windautomat.applications
VALUES
  (
    '88a4bc01-9cb6-4001-a07c-b842657e6f81',
    'tactical-rmm',
    'v0.18.2',
    'config_tactical_rmm',
    FALSE,
    'tacticalRmm'
  );

INSERT INTO
  windautomat.operating_systems
VALUES
  (
    'd6053b87-ca8d-4604-8b17-712bc4c88fac',
    'debian-12',
    'v12.6.0',
    'debian'
  ),
  (
    'b5e123ed-86bb-4802-9cc5-3b8c38d52ea5',
    'debian-77',
    'v77.6.0',
    'debian'
  );

INSERT INTO
  windautomat.hypervisors
VALUES
  (
    '49834f47-fc60-4f92-b290-a920fecb43e1',
    '10.25.0.24',
    'pve-a',
    'windautomat_test@pve!windautomat_test',
    'c9eccbaf-7575-45f2-8eb1-b1a000a319bf',
    'PBS-oer',
    'hddpool'
  ),
  (
    'f4f222c0-ca11-4a33-bea8-a1cb995a00f8',
    '192.0.2.17',
    'pve-test',
    'testeroni@pve!testing',
    'c9eccbaf-7575-45f2-8eb1-b1a000a319bf',
    'PBS-test',
    'testpool'
  );

INSERT INTO
  windautomat.machines (
    id,
    type,
    operating_system_id,
    fqdn,
    ssh_private_key__bitwarden_secret_id
  )
VALUES
  (
    '359d887e-40a7-43c0-8ef2-5db9438645b8',
    'virtual',
    'd6053b87-ca8d-4604-8b17-712bc4c88fac',
    '10.25.77.10',
    'f0ea26f1-e5d5-42ee-9c20-b1a000b56015'
  );

INSERT INTO
  windautomat.virtual_machine_details
VALUES
  (
    600,
    '49834f47-fc60-4f92-b290-a920fecb43e1',
    '359d887e-40a7-43c0-8ef2-5db9438645b8'
  );

-- INSERT INTO windautomat.deployments ('id', '') VALUES (
--     '4e3eb917-00d0-4bac-b410-066e4de9d8de',
-- )

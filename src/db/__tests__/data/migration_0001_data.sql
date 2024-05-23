INSERT INTO
  windautomat.config_tables
VALUES
  ('config_opnsense'),
  ('config_univention');

INSERT INTO
  windautomat.applications
VALUES
  (
    '198be6e8-8dd3-4b15-b755-8f7aff1cef3e',
    'opnsense',
    '24.1.6',
    'config_opnsense',
    TRUE
  );

INSERT INTO
  windautomat.operating_systems
VALUES
  (
    '38ec4249-06ff-4ea2-b2e7-b8f867b7c501',
    'Debian Bookworm',
    '12.5.0'
  );

INSERT INTO
  windautomat.hypervisors
VALUES
  (
    '5fb5001f-7ada-47ed-83aa-b181c204795c',
    'pve-a.windreserve.de',
    'pve-a',
    'windautomat@pve!windautomat002',
    '2936be08-090a-46c8-b004-b16c009deb83',
    'PBS-oer',
    'hddpool'
  );

INSERT INTO
  windautomat.machines
VALUES
  (
    'a9b4c396-a5a9-41d9-9db4-b05a5b77b111',
    'virtual',
    '38ec4249-06ff-4ea2-b2e7-b8f867b7c501',
    'test.windreserve.de',
    'd190fb73-cb26-49ab-a10d-b16c00a078d0',
    'b517c4ea-4263-4b06-b346-b16c00a094c6',
    '90a100f8-3374-4727-98d4-b16c00a0c5ac'
  ),
  (
    '57d95a33-40ff-408d-b60a-32049b8e45d1',
    'baremetal',
    NULL,
    'test-opnsense.windreserve.de',
    NULL,
    NULL,
    NULL
  ),
  (
    '6d029daf-5a92-49f1-91ed-31e9c0db4e1f',
    'virtual',
    NULL,
    '10.25.10.67',
    'd190fb73-cb26-49ab-a10d-b16c00a078d0',
    NULL,
    NULL
  );

INSERT INTO
  windautomat.virtual_machine_details
VALUES
  (
    901,
    '5fb5001f-7ada-47ed-83aa-b181c204795c',
    'a9b4c396-a5a9-41d9-9db4-b05a5b77b111'
  );

INSERT INTO
  windautomat.deployments
VALUES
  (
    'aa8f96be-4ce3-453c-962a-95a1f670a994',
    '198be6e8-8dd3-4b15-b755-8f7aff1cef3e',
    '24.1.1',
    TRUE,
    '57d95a33-40ff-408d-b60a-32049b8e45d1'
  ),
  (
    '3655779f-72e5-4535-b944-f5e8ccbe55d6',
    '198be6e8-8dd3-4b15-b755-8f7aff1cef3e',
    '24.1.1',
    TRUE,
    '6d029daf-5a92-49f1-91ed-31e9c0db4e1f'
  );

INSERT INTO
  windautomat.config_opnsense
VALUES
  (
    '70481602-4951-4313-9c73-5b0036383fde',
    'aa8f96be-4ce3-453c-962a-95a1f670a994',
    'https://test-opnsense.windreserve.de',
    'a34ede7e-2413-4393-aa63-b16c00a3f270',
    '50eba108-5406-4b76-a5ed-b16c00a42a83'
  )

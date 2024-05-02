INSERT INTO
  windautomat.services
VALUES
  (
    '2814de17-f2bf-46b7-99e8-f8b7f1855910',
    'opnsense',
    'v3.0.1',
    'config_opnsense'
  );

INSERT INTO
  windautomat.instances
VALUES
  (
    'ab468e65-53f6-465d-9a86-52be1c36dd30',
    'opnsense.oer',
    'v3.0.0',
    FALSE,
    '2814de17-f2bf-46b7-99e8-f8b7f1855910'
  );

INSERT INTO
  windautomat.config_opnsense
VALUES
  (
    'ab468e65-53f6-465d-9a86-52be1c36dd30',
    'https://opnsense.oer.windreserve.de',
    '12',
    '13'
  );

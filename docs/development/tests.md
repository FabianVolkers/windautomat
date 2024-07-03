The test suite runs on github actions at every PR to main.

## Local Testing

### Config

Running tests locally it's recommended to use a `.env.test` file which is [automatically used by bun](https://bun.sh/docs/runtime/env#setting-environment-variables) when running tests (based on `$NODE_ENV`).

> I would also strongly recommend to set at least a different database, if not a different db user for the tests. **Some of the tests are VERY destructive**

The good news is, all you need to do is specify the db user and database name in .env.test. and `/tests/setupTestDb.ts` will execute `/scripts/setup_test_db.sh` which takes care of creating the test db. Just make sure to use setupTestDb.ts as a preload when running the tests (see examples below)

### Pipeline Unit Tests

### API Tests

### DB Migration Tests

### E2E Tests

These cannot run fully locally, but with a network connection to a proxmox virtual environment they can also be executed on your machine.

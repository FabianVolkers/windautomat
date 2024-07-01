The test suite runs on github actions at every PR to main.

## Local Testing

Running tests locally it's recommended to use a `.env.test` file which is [automatically used by bun](https://bun.sh/docs/runtime/env#setting-environment-variables) when running tests (based on `$NODE_ENV`).

### Pipeline Unit Tests

### API Tests

### DB Migration Tests

### E2E Tests

These cannot run fully locally, but with a network connection to a proxmox virtual environment they can also be executed on your machine.

import { afterAll, beforeAll } from "bun:test";
import { logger } from "../src/logger";
import type { SpawnOptions, Subprocess } from "bun";

let proc: Subprocess<SpawnOptions.Writable, SpawnOptions.Readable, SpawnOptions.Readable>;

beforeAll(async () => {
  logger.info("Starting test environment");
  proc = Bun.spawn(["bun", "run", "src/index.ts"], {
    env: {
      POSTGRES_HOST: "127.0.0.1",
      POSTGRES_DATABASE: "windautomat-test",
      POSTGRES_USER: "windautomat",
      POSTGRES_PASSWORD: "windautomat",
      POSTGRES_REJECT_UNAUTHORIZED: "false",
      POSTGRES_DISABLE_SSL: "true"
    }
  });

  const decoder = new TextDecoder();

  for await (const line of proc.stdout as ReadableStream<Uint8Array>) {
    const str = decoder.decode(line);
    if (str.includes("Starting full server on port 8000...")) break;
  }

  logger.info("Started test server");
});

afterAll(async () => {
  logger.info("Killing test server");
  proc.kill();
  await proc.exited;
  logger.info("Killed test server");
});

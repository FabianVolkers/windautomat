import { afterAll, beforeAll } from "bun:test";
import { logger } from "../src/logger";
import type { SpawnOptions, Subprocess } from "bun";

let proc: Subprocess<SpawnOptions.Writable, SpawnOptions.Readable, SpawnOptions.Readable>;

beforeAll(async () => {
  logger.info("Starting test environment");

  proc = Bun.spawn(["bun", "run", "src/index.ts"], {
    // env: {
    //   POSTGRES_HOST: Bun.env.WINDAUTOMAT_TEST_POSTGRES_HOST,
    //   POSTGRES_DATABASE: Bun.env.WINDAUTOMAT_TEST_POSTGRES_DATABASE,
    //   POSTGRES_USER: Bun.env.WINDAUTOMAT_TEST_POSTGRES_USER,
    //   POSTGRES_PASSWORD: Bun.env.WINDAUTOMAT_TEST_POSTGRES_PASSWORD,
    //   POSTGRES_REJECT_UNAUTHORIZED: Bun.env.WINDAUTOMAT_TEST_POSTGRES_REJECT_UNAUTHORIZED,
    //   POSTGRES_DISABLE_SSL: Bun.env.WINDAUTOMAT_TEST_POSTGRES_DISABLE_SSL
    // }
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

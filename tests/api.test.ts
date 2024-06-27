import { afterAll, beforeAll } from "bun:test";
import { logger } from "../src/logger";
import type { SpawnOptions, Subprocess } from "bun";

let proc: Subprocess<SpawnOptions.Writable, SpawnOptions.Readable, SpawnOptions.Readable>;

beforeAll(async () => {
  logger.info("Starting test environment");
  proc = Bun.spawn(["bun", "run", "src/index.ts"]);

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

import { mock } from "bun:test";

export const taskListener = mock(async (value: string) => {
  return;
});

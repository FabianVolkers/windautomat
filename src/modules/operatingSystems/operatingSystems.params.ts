import type { AbstractParams } from "../types";
import type { Machine } from "../machines/machines.schema";

export type AbstractOperatingSystemParams = AbstractParams & {
  machine: Machine;
};

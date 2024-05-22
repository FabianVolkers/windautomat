import type { AbstractParams } from "../../types/module";
import type { Machine } from "../machines/machines.schema";

export type AbstractOperatingSystemParams = AbstractParams & {
  machine: Machine;
};

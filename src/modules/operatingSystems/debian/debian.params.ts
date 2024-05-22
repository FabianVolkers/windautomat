import type { Machine } from "../../machines/machines.schema";
import type { AbstractOperatingSystemConfig } from "../operatingSystems.config";

export type DebianParams = AbstractOperatingSystemConfig & {
  machine: Machine;
};

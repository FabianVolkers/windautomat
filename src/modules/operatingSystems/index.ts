import { debian } from "./debian";
import { getOperatingSystem, getOperatingSystems } from "./operatingSystems.methods";

export const operatingSystemMethods = {
  getOperatingSystem,
  getOperatingSystems
};

export const enabledOperatingSystems: { [key: string]: any } = {
  debian
};

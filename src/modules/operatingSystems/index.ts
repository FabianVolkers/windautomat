import { debian } from "./debian";
import * as rpcMethods from "./operatingSystems.methods";
import * as logic from "./operatingSystems.logic";

export const operatingSystemMethods = {
  ...rpcMethods
};

export const operatingSystemModule = {
  ...logic
};

export const enabledOperatingSystems: { [key: string]: any } = {
  debian
};

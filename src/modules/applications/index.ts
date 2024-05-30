import * as rpcMethods from "./applications.methods";
import * as logic from "./applications.logic";
import { OPNsense } from "./opnsense";

export const enabledApplications: { [key: string]: any } = {
  OPNsense
};

export const applicationMethods = {
  ...rpcMethods
};

export const applicationModule = {
  ...logic
};

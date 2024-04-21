import { getApplication, getApplications } from "./applications.methods";
import { OPNsense } from "./opnsense";

export const enabledApplications: {[key: string]: any} = {
    OPNsense,
}

export const applicationMethods = {
    getApplications,
    getApplication
  };

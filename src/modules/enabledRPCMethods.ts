import { applicationMethods } from "./applications";
import { encryptionMethods } from "./encryption";
import { configMethods } from "./configs";
import { operatingSystemMethods } from "./operatingSystems";
import { machineMethods } from "./machines";
import { deploymentMethods } from "./deployments";
import { taskMethods } from "./tasks/tasks.methods";
import { hypervisorMethods } from "./hypervisors";

export const enabledRPCMethods: any = {
  ...applicationMethods,
  ...configMethods,
  ...encryptionMethods,
  ...operatingSystemMethods,
  ...machineMethods,
  ...deploymentMethods,
  ...taskMethods,
  ...hypervisorMethods
};

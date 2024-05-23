import { applicationMethods } from "./applications";
import { encryptionMethods } from "./encryption";
import { configMethods } from "./configs";
import { operatingSystemMethods } from "./operatingSystems";

export const enabledMethods: any = {
  ...applicationMethods,
  ...configMethods,
  ...encryptionMethods,
  ...operatingSystemMethods
};

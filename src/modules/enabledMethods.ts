import { applicationMethods } from "./applications";
import { encryptionMethods } from "./encryption";
import { configMethods } from "./configs";
import { debianMethods } from "./operatingSystems/debian";
import { operatingSystemMethods } from "./operatingSystems";

export const enabledMethods: any = {
  ...applicationMethods,
  ...configMethods,
  ...debianMethods,
  ...encryptionMethods,
  ...operatingSystemMethods
};

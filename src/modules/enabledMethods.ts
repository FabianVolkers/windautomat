import { applicationMethods } from "./applications";
import { encryptionMethods } from "./encryption";
import { configMethods } from "./configs";
import { debianMethods } from "./operatingSystems/debian";

export const enabledMethods: any = {
  ...applicationMethods,
  ...configMethods,
  ...encryptionMethods,
  ...debianMethods
};

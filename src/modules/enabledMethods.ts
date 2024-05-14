import { applicationMethods } from "./applications";
import { bitlockerMethods } from "./bitlocker";
import { configMethods } from "./configs";
import { debianMethods } from "./operatingSystems/debian";

export const enabledMethods: any = {
  ...applicationMethods,
  ...configMethods,
  ...bitlockerMethods,
  ...debianMethods
};

import { applicationMethods } from "./applications";
import { bitlockerMethods } from "./bitlocker";
import { configMethods } from "./configs";

export const enabledMethods: any = {
  ...applicationMethods,
  ...configMethods,
  ...bitlockerMethods
};

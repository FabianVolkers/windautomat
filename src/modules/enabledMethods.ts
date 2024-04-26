import { applicationMethods } from "./applications";
import { configMethods } from "./configs";

export const enabledMethods: any = {
  ...applicationMethods,
  ...configMethods
};

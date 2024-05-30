import { applicationModule } from "./applications";

export const enabledModules: { [key: string]: any } = {
  ...applicationModule
};

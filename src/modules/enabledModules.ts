import { applicationModule } from "./applications";
import { machineModule } from "./machines";

export const enabledModules: { [key: string]: any } = {
  ...applicationModule,
  ...machineModule
};

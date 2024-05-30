import { applicationModule } from "./applications";
import { deploymentModule } from "./deployments";
import { machineModule } from "./machines";

export const enabledModules: { [key: string]: any } = {
  ...applicationModule,
  ...machineModule,
  ...deploymentModule
};

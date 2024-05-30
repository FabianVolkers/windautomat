import { applicationModule } from "./applications";
import { deploymentModule } from "./deployments";
import { machineModule } from "./machines";
import { operatingSystemModule } from "./operatingSystems";

export const enabledModules: { [key: string]: any } = {
  ...applicationModule,
  ...machineModule,
  ...deploymentModule,
  ...operatingSystemModule
};

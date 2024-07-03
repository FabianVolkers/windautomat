import { applicationModule } from "./applications";
import { deploymentModule } from "./deployments";
import { hypervisorModule } from "./hypervisors";
import { machineModule } from "./machines";
import { operatingSystemModule } from "./operatingSystems";
import { taskModule } from "./tasks/tasks.logic";

export const enabledModules: { [key: string]: any } = {
  ...applicationModule,
  ...machineModule,
  ...deploymentModule,
  ...operatingSystemModule,
  ...taskModule,
  ...hypervisorModule
};

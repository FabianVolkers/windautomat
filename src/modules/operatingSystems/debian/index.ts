import type { AbstractServiceParams, ServiceModule } from "../../../types/module";
import type { DebianConfig } from "./debian.config";
import { checkForUpdate, performUpdate } from "./debian.logic";
import type { DebianServices } from "./debian.services";

export { debianMethods } from "./debian.methods";

export type DebianParams = AbstractServiceParams & {
  config: DebianConfig;
  services: DebianServices;
};

export const debian: ServiceModule<DebianParams> = {
  checkForUpdate,
  performUpdate
};

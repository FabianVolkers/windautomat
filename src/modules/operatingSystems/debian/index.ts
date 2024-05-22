import type { ServiceModule } from "../../../types/module";
import { checkForUpdate, performUpdate } from "./debian.logic";
import type { DebianParams } from "./debian.params";
import type { DebianServices } from "./debian.services";

export { debianMethods } from "./debian.methods";

export const debian: ServiceModule<DebianParams, DebianServices> = {
  checkForUpdate,
  performUpdate
};

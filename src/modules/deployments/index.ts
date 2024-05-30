import { getDeployment, getDeployments } from "./deployments.methods";
import * as logic from "./deployments.logic";

export const deploymentMethods = {
  getDeployment,
  getDeployments
};

export const deploymentModule = {
  ...logic
};

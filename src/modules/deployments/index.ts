import { getDeployment, getDeploymentUpdate, getDeployments } from "./deployments.methods";
import * as logic from "./deployments.logic";

export const deploymentMethods = {
  getDeployment,
  getDeployments,
  getDeploymentUpdate
};

export const deploymentModule = {
  ...logic
};

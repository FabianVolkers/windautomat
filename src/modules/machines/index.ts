import { getMachines } from "./machines.methods";
import * as logic from "./machines.logic";

export const machineMethods = {
  getMachines
};

export const machineModule = {
  ...logic
};

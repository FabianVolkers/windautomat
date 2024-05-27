import { logger } from "../../../logger";
import type { ServiceModule, TaskCallbacks } from "../../types";
import type { OPNsenseParams } from "./opnsense.params";
import { type OPNsenseServices, opnsenseServices } from "./opnsense.services";

export const loadParams: ServiceModule<OPNsenseParams, OPNsenseServices>["loadParams"] = async (
  deploymentId
) => {
  logger.debug(`Loading OPNsense config for deployment ${deploymentId}`);

  return {
    OPNSENSE_URL: process.env.OPNSENSE_URL || "",
    OPNSENSE_API_KEY: process.env.OPNSENSE_API_KEY || "",
    OPNSENSE_API_SECRET: process.env.OPNSENSE_API_SECRET || ""
  };
};

export const checkForUpdate: ServiceModule<OPNsenseParams, OPNsenseServices>["checkForUpdate"] = async (
  taskId: string,
  config: OPNsenseParams,
  callbacks: TaskCallbacks,
  services: OPNsenseServices = opnsenseServices
) => {
  const { performApiCall } = services;

  const data: any = await performApiCall("/api/core/firmware/status", config);

  if (data["status"] === "update") {
    console.log("Update available");
  }

  return taskId;
};

export const performUpdate: ServiceModule<OPNsenseParams, OPNsenseServices>["performUpdate"] = async (
  taskId: string,
  config: OPNsenseParams,
  callbacks: TaskCallbacks,
  services: OPNsenseServices = opnsenseServices
) => {
  const { performApiCall } = services;

  const data: any = await performApiCall("/api/core/firmware/upgrade", config);

  return taskId;
};

export const createBackup: ServiceModule<OPNsenseParams, OPNsenseServices>["createBackup"] = async (
  taskId: string,
  params: OPNsenseParams,
  callbacks: TaskCallbacks,
  services = opnsenseServices
) => {
  throw new Error("opnsense.createBackup is not implemented");
  return taskId;
};

export const restoreBackup: ServiceModule<OPNsenseParams, OPNsenseServices>["restoreBackup"] = async (
  taskId: string,
  params: OPNsenseParams,
  callbacks: TaskCallbacks,
  services = opnsenseServices
) => {
  throw new Error("opnsense.restoreBackup is not implemented");
  return taskId;
};

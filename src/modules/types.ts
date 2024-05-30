import type { Task } from "./tasks/tasks.schema";

export type TaskCallbacks = {
  onSuccess: (taskId: string, params?: any) => Promise<void>;
  onError: (taskId: string, errorMsg: string, errorObj?: any, params?: any) => Promise<void>;
};

export type ServiceModule<Params, Services> = {
  loadParams: (task: Task) => Promise<Params>;
  checkForUpdate: (
    taskId: string,
    params: Params,
    callbacks: TaskCallbacks,
    services?: Services
  ) => Promise<string>;
  performUpdate: (
    taskId: string,
    params: Params,
    callbacks: TaskCallbacks,
    services?: Services
  ) => Promise<string>;
  createBackup: (
    taskId: string,
    params: Params,
    callbacks: TaskCallbacks,
    services?: Services
  ) => Promise<string>;
  restoreBackup: (
    taskId: string,
    params: Params,
    callbacks: TaskCallbacks,
    services?: Services
  ) => Promise<string>;
};

export type AbstractParams = {
  [index: string]: any;
};

export type AbstractServices = {
  [index: string]: any;
};

import { logger } from "../../logger";
import type { Hypervisor } from "../../modules/hypervisors/hypervisors.schema";
import { determineVMType, performApiCall } from "./helpers";

export async function createSnapshot(vmid: number, pve: Hypervisor) {
  // required permissions: VM.Snapshot

  const vmType = await determineVMType(vmid, pve);

  // POST
  const response: any = await performApiCall("POST", `/${vmType}/${vmid}/snapshot`, pve);

  return response;
}

export async function createBackup(vmid: number, pve: Hypervisor) {
  // required permissions: VM.Backup /vmid, Datastore.AllocateSpace /storage/storageId

  const backupUUID = crypto.randomUUID();

  const requestParams = {
    storage: pve.pve_backup_storage,
    vmid: `${vmid}`,
    mode: "stop",
    remove: 0,
    "notification-mode": "auto",
    "notes-template": `windautomat {{node}} {{vmid}} {{guestname}} ${backupUUID}`
  };

  const requestParamsString = Object.entries(requestParams)
    .map((e) => `${e[0]}=${e[1]}`)
    .join("&");

  const response: any = await performApiCall("POST", `/vzdump?${encodeURI(requestParamsString)}`, pve);
  const taskUpId = response.data;
  // returns: data: "UPID:pve-a:0001A18B:0011ABF3:662FB058:vzdump:301:windautomat@pve!windautomat002:"

  return [backupUUID, taskUpId];
}

async function getBackup(backupUUID: string, vmid: number, pve: Hypervisor) {
  const response: any = await performApiCall("GET", `/storage/${pve.pve_backup_storage}/content?content=backup&vmid=${vmid}`, pve);

  const [backup] = response.data.filter((backup: any) => backup.notes.endsWith(backupUUID));

  // if(backups.length > 1){
  //     logger.error(backups, `Found more than 1 backup with uuid ${backupUUID}`)
  //     return
  // }

  if (!backup) {
    logger.error(`Could not find backup with id ${backupUUID}`);
    return [];
  }

  return [backup.volid, backup.subtype];
}

export async function restoreBackup(backupUUID: string, vmid: number, pve: Hypervisor) {
  // required permissions: Datastore.AllocateSpace /storage/hddpool
  const [backupVolId, vmType] = await getBackup(backupUUID, vmid, pve);

  if (!(backupVolId && vmType)) {
    logger.error(`Backup ${backupUUID} not found for ${vmid}. Aborting restore`);
    return;
  }

  const requestParams = {
    vmid: `${vmid}`,
    force: 1,
    storage: pve.pve_storage_pool,
    ostemplate: backupVolId,
    restore: 1
  };

  const requestParamsString = Object.entries(requestParams)
    .map((e) => `${e[0]}=${e[1]}`)
    .join("&");

  const response: any = await performApiCall("POST", `/${vmType}?${encodeURI(requestParamsString)}`, pve);
  const taskUpId = response.data;

  return taskUpId;
}

export async function getTaskStatus(upid: string, pve: Hypervisor) {
  const response: any = await performApiCall("GET", `/tasks/${upid}/status`, pve);

  if (!response) {
    logger.error(`Could not get task status for task ${upid}`);
    return;
  }
  return response.data;
}

// console.log(await createBackup(301, "10.25.0.24", pveBackupStorage));

// console.log(await restoreBackup("891d774a-d437-45fa-9676-860b0c1979dc", 301, "10.25.0.24", pveBackupStorage))

// console.log(await getTaskStatus("UPID:pve-a:0001A18B:0011ABF3:662FB058:vzdump:301:windautomat@pve!windautomat002:", "10.25.0.24"))

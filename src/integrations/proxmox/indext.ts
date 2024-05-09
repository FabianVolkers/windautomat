import { logger } from "../../logger";
import type { Hypervisor } from "../../modules/hypervisors/hypervisors.schema";

async function performApiCall(method: "GET" | "POST", endpoint: string, pve: Hypervisor, requestBody?: any) {
  logger.debug(`${method} ${endpoint}`);
  const response = await fetch(`https://${pve.fqdn}:8006/api2/json/nodes/${pve.node_name}${endpoint}`, {
    method: method,
    headers: {
      Authorization: `PVEAPIToken=${pve.pve_token_id}=${pve.pve_secret}`
    },
    body: requestBody,
    tls: { rejectUnauthorized: false }
  });

  if (response.status >= 400) {
    logger.error(`${response.status} ${response.statusText}`);
    response.json().then((data: any) => (data.errors ? logger.error(data.errors) : ""));
    return;
  }

  return response.json();
}

async function isVMType(vmid: number, vmType: "qemu" | "lxc", pve: Hypervisor) {
  // required permissions: VM.Audit

  const response: any = await performApiCall("GET", `/${vmType}`, pve);

  return response.data.filter((vm: any) => vm.vmid === vmid).length > 0;
}

async function determineVMType(vmid: number, pve: Hypervisor) {
  if (await isVMType(vmid, "qemu", pve)) {
    return "qemu";
  } else if (await isVMType(vmid, "lxc", pve)) {
    return "lxc";
  }
}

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

  return [backup.volid, backup.subtype];
}

export async function restoreBackup(backupUUID: string, vmid: number, pve: Hypervisor) {
  // required permissions: Datastore.AllocateSpace /storage/hddpool
  const [backupVolId, vmType] = await getBackup(backupUUID, vmid, pve);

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

  return response.data;
}

// console.log(await createBackup(301, "10.25.0.24", pveBackupStorage));

// console.log(await restoreBackup("891d774a-d437-45fa-9676-860b0c1979dc", 301, "10.25.0.24", pveBackupStorage))

// console.log(await getTaskStatus("UPID:pve-a:0001A18B:0011ABF3:662FB058:vzdump:301:windautomat@pve!windautomat002:", "10.25.0.24"))

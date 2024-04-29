import { logger } from "../../logger";

const node = "pve-a"
const pveTokenId = "windautomat@pve!windautomat002"
const pveSecret = "39623459-28cc-40bf-805c-3ec3ac95b818"
const pveBackupStorage = "PBS-oer";
const pveRestoreStorage = "hddpool"

async function performApiCall(method: "GET" | "POST", endpoint: string, requestBody?: any){
    logger.debug(`${method} ${endpoint}`)
    const response = await fetch(endpoint, {
        method: method,
        headers: {
          Authorization: `PVEAPIToken=${pveTokenId}=${pveSecret}`
        },
        body: requestBody,
        tls: {rejectUnauthorized: false}
      });

      if (response.status >= 400){
        logger.error(`${response.status} ${response.statusText}`)
        response.json().then((data: any) => data.errors ? logger.error(data.errors) : "")
        return
      }

      return response.json()
}

async function isVMType(vmid: number, pveHost: string, vmType: "qemu" | "lxc"){
    // required permissions: VM.Audit

    const response: any = await performApiCall("GET", `https://${pveHost}:8006/api2/json/nodes/${node}/${vmType}`)

    return response.data.filter((vm: any) => vm.vmid === vmid).length > 0;
}

async function determineVMType(vmid: number, pveHost: string){
    
    if(await isVMType(vmid, pveHost, "qemu")){
        return "qemu"
    } else if(await isVMType(vmid, pveHost, "lxc")){
        return "lxc"
    }

}

export async function createSnapshot(vmid: number, pveHost: string){
    // required permissions: VM.Snapshot

    const vmType = await determineVMType(vmid, pveHost);

    // POST 
    const response: any = await performApiCall("POST", `https://${pveHost}:8006/api2/json/nodes/${node}/${vmType}/${vmid}/snapshot`);

    return response
}

export async function createBackup(vmid: number, pveHost: string, backupStorage: string){
    // required permissions: VM.Backup /vmid, Datastore.AllocateSpace /storage/storageId

    const backupUUID = crypto.randomUUID();

    const requestParams = {
        storage: backupStorage,
        vmid: `${vmid}`,
        mode: "stop",
        remove: 0,
        "notification-mode": "auto",
        "notes-template": `windautomat {{node}} {{vmid}} {{guestname}} ${backupUUID}`
    }

    const requestParamsString = Object.entries(requestParams).map((e) => `${e[0]}=${e[1]}`).join("&");

    const response: any = await performApiCall("POST", `https://${pveHost}:8006/api2/json/nodes/${node}/vzdump?${encodeURI(requestParamsString)}`);
    const taskUpId = response.data
    // returns: data: "UPID:pve-a:0001A18B:0011ABF3:662FB058:vzdump:301:windautomat@pve!windautomat002:"

    return [backupUUID, taskUpId]

}

async function getBackup(backupUUID: string, vmid: number, pveHost: string, backupStorage: string){

    const response: any = await performApiCall("GET", `https://${pveHost}:8006/api2/json/nodes/pve-a/storage/${backupStorage}/content?content=backup&vmid=${vmid}`)

    const [backup] = response.data.filter((backup: any) => backup.notes.endsWith(backupUUID))

    // if(backups.length > 1){
    //     logger.error(backups, `Found more than 1 backup with uuid ${backupUUID}`)
    //     return
    // }

    return [backup.volid, backup.subtype]
}

export async function restoreBackup(backupUUID: string, vmid: number, pveHost: string, backupStorage: string){
    // required permissions: Datastore.AllocateSpace /storage/hddpool
    const [backupVolId, vmType] = await getBackup(backupUUID, vmid, pveHost, backupStorage);

    const requestParams = {
        vmid: "301",
        force: 1,
        storage: pveRestoreStorage,
        ostemplate: backupVolId,
        restore: 1
    }

    const requestParamsString = Object.entries(requestParams).map(e => `${e[0]}=${e[1]}`).join("&");

    const response: any = await performApiCall("POST", `https://${pveHost}:8006/api2/json/nodes/${node}/${vmType}?${encodeURI(requestParamsString)}`)
    const taskUpId = response.data

    return taskUpId
}

export async function getTaskStatus(upid: string, pveHost: string){
    const response: any = await performApiCall("GET", `https://${pveHost}:8006/api2/json/nodes/${node}/tasks/${upid}/status`)

    return response.data
}

// console.log(await createBackup(301, "10.25.0.24", pveBackupStorage));

// console.log(await restoreBackup("891d774a-d437-45fa-9676-860b0c1979dc", 301, "10.25.0.24", pveBackupStorage))

console.log(await getTaskStatus("UPID:pve-a:0001A18B:0011ABF3:662FB058:vzdump:301:windautomat@pve!windautomat002:", "10.25.0.24"))

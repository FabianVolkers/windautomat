import { logger } from "../../logger";

const node = "pve-a"
const pveTokenId = "windautomat@pve!windautomat002"
const pveSecret = "39623459-28cc-40bf-805c-3ec3ac95b818"
const pveBackupStorage = "PBS-oer";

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

    const requestParams = {
        storage: backupStorage,
        vmid: `${vmid}`,
        mode: "stop",
        remove: 0,
        "notification-mode": "auto",
        "notes-template": "windautomat {{node}} {{vmid}} {{guestname}}"
    }

    const requestParamsString = Object.entries(requestParams).map((e) => `${e[0]}=${e[1]}`).join("&");

    const response: any = await performApiCall("POST", `https://${pveHost}:8006/api2/json/nodes/${node}/vzdump?${encodeURI(requestParamsString)}`);

    // returns: data: "UPID:pve-a:0001A18B:0011ABF3:662FB058:vzdump:301:windautomat@pve!windautomat002:"
    console.log(response)

}

await createBackup(301, "10.25.0.24", pveBackupStorage)
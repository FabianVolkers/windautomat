import { createBackup, getBackup, restoreBackup } from "./backup";
import { getTaskStatus } from "./helpers";

// console.log(await createBackup(301, "10.25.0.24", pveBackupStorage));

// console.log(await restoreBackup("891d774a-d437-45fa-9676-860b0c1979dc", 301, "10.25.0.24", pveBackupStorage))

// console.log(await getTaskStatus("UPID:pve-a:0001A18B:0011ABF3:662FB058:vzdump:301:windautomat@pve!windautomat002:", "10.25.0.24"))

export const proxmox = {
  createBackup,
  getBackup,
  restoreBackup,
  getTaskStatus
};

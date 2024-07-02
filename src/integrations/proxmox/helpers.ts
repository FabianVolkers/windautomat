import { getSecret } from "../../bitwarden";
import { logger } from "../../logger";
import type { Hypervisor } from "../../modules/hypervisors/hypervisors.schema";

export async function performApiCall(
  method: "GET" | "POST",
  endpoint: string,
  pve: Hypervisor,
  requestBody?: any
) {
  logger.debug(`${method} ${endpoint}`);
  const pve_secret = await getSecret(pve.pve_secret__bitwarden_secret_id);
  const response = await fetch(`https://${pve.fqdn}:8006/api2/json/nodes/${pve.node_name}${endpoint}`, {
    method: method,
    headers: {
      Authorization: `PVEAPIToken=${pve.pve_token_id}=${pve_secret}`
    },
    body: requestBody,
    tls: { rejectUnauthorized: false }
  });

  if (response.status >= 400) {
    logger.error(`${response.status} ${response.statusText}`);
    // response.json().then((data: any) => (data.errors ? logger.error(data.errors) : ""));
    return;
  }

  return await response.json();
}

export async function isVMType(vmid: number, vmType: "qemu" | "lxc", pve: Hypervisor) {
  // required permissions: VM.Audit

  const response: any = await performApiCall("GET", `/${vmType}`, pve);

  return response.data.filter((vm: any) => vm.vmid === vmid).length > 0;
}

export async function determineVMType(vmid: number, pve: Hypervisor) {
  if (await isVMType(vmid, "qemu", pve)) {
    return "qemu";
  } else if (await isVMType(vmid, "lxc", pve)) {
    return "lxc";
  }
}

export async function getTaskStatus(upid: string, pve: Hypervisor) {
  const response: any = await performApiCall("GET", `/tasks/${upid}/status`, pve);

  if (!response) {
    logger.error(`Could not get task status for task ${upid}`);
    return;
  }
  return response.data;
}

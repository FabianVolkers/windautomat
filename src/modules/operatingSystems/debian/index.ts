import { register } from "prom-client";
import { config, loadInitialConfig, reloadConfig } from "../../../config";
import type { Machine } from "../../machines/machines.schema";
import { checkForUpdate, performUpdate } from "./debian.methods";
import { sendTmuxCommand, sendSshCommand } from "../../../helpers/ssh";
import { registerUnlock } from "../..";
import { server } from "../../../rpc";
import { registerRoutes } from "../../../http/router";
import { startHttpServer } from "../../../http";
import { logger } from "../../../logger";

export const debian = {
  checkForUpdate,
  performUpdate
};

export const machine: Machine = {
  id: "a9b4c396-a5a9-41d9-9db4-b05a5b77b111",
  type: "virtual",
  operating_system_id: "38ec4249-06ff-4ea2-b2e7-b8f867b7c501",
  fqdn: "10.25.10.67",
  ssh_private_key__bitwarden_secret_id: "d190fb73-cb26-49ab-a10d-b16c00a078d0",
  ssh_private_key_password__bitwarden_secret_id: "b517c4ea-4263-4b06-b346-b16c00a094c6",
  sudo_password__bitwarden_secret_id: "90a100f8-3374-4727-98d4-b16c00a0c5ac"
};

async function main() {
  await loadInitialConfig();
  await reloadConfig();
  registerUnlock(server);
  await registerRoutes();
  // await registerRoutes();
  const unlockServer = await startHttpServer(8000);

  if (config.I_AM_STUPID_AND_I_DONT_WANT_ENCRYPTION_AT_REST_SO_HERE_IS_THE_MASTER_PASWORD) {
    logger.warn("Automatically unlocking full server");
    await fetch(`http://localhost:${8000}/json-rpc`, {
      method: "POST",
      body: JSON.stringify({
        jsonrpc: "2.0",
        method: "unlock",
        params: {
          password: config.I_AM_STUPID_AND_I_DONT_WANT_ENCRYPTION_AT_REST_SO_HERE_IS_THE_MASTER_PASWORD
        },
        id: 3
      })
    });
  }

  unlockServer.stop();

  //   await sendSshCommand(machine, "echo hello");
  //console.log(await sendTmuxCommand(machine, "echo pauli", 'd3853be6-cb8e-4f03-b38d-199fa912ae4b'));
  const { getMachineForDeployment } = await import("../../machines/machines.logic");
  const newMachine = await getMachineForDeployment("3655779f-72e5-4535-b944-f5e8ccbe55d6");
  checkForUpdate(newMachine);
}

// main()

export const debianMethods = {
  checkForUpdate,
  performUpdate
};

import type { Machine } from "../../machines/machines.schema";
import { checkForUpdate, performUpdate } from "./debian.methods";
import { sendCommandOverSsh } from "./debian.services";

export const debian = {
  checkForUpdate,
  performUpdate
};

await import("../../../index");

const machine: Machine = {
  id: "a9b4c396-a5a9-41d9-9db4-b05a5b77b111",
  type: "virtual",
  operating_system_id: "38ec4249-06ff-4ea2-b2e7-b8f867b7c501",
  fqdn: "10.25.10.67",
  ssh_private_key__bitwarden_secret_id: "d190fb73-cb26-49ab-a10d-b16c00a078d0",
  ssh_private_key_password__bitwarden_secret_id: "b517c4ea-4263-4b06-b346-b16c00a094c6",
  sudo_password__bitwarden_secret_id: "90a100f8-3374-4727-98d4-b16c00a0c5ac"
};

await sendCommandOverSsh(machine, "echo hello");

import type { Machine } from "../../machines/machines.schema";

export async function checkForUpdate(machine: Machine) {
  // apt update
  // apt list --upgradable
}

export async function performUpdate(machine: Machine) {}

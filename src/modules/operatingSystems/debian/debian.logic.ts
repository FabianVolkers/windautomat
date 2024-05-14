import type { Machine } from "../../machines/machines.schema";
import { sendSshCommand, sendTmuxCommand } from "../../../helpers/ssh";

export async function checkForUpdate(machine: Machine, services = { sendTmuxCommand, sendSshCommand }) {
  // Update apt repositories
  const { sendTmuxCommand, sendSshCommand } = services;
  const session = await sendTmuxCommand(machine, ["sudo", "apt-get", "update"]);

  console.log(session);
  // wait for command to finish
  // this will likely need to be implemented by writing a file once the update command has succeeded
  // something like readDetachedSessionSuccess(machine, $filename)

  // Get list of upgradable packages
  // const upgradable = await sendSshCommand(machine, "apt list --upgradable")
}

export async function performUpdate(machine: Machine, services = { sendTmuxCommand, sendSshCommand }) {}

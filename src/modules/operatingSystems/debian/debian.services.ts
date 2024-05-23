import { sendSshCommand, sendTmuxCommand } from "../../../helpers/ssh";

export type DebianServices = {
  sendTmuxCommand: typeof sendTmuxCommand;
  sendSshCommand: typeof sendSshCommand;
};

export const debianServices: DebianServices = {
  sendTmuxCommand,
  sendSshCommand
};

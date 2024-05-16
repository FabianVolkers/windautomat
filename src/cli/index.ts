import { parseArgs } from "util";

import { unlock } from "../modules/encryption/encryption.logic";
import { config } from "../config";
import { logger } from "../logger";
// import { enabledOptions } from "./enabledCommands";

export let { values, positionals }: { values: any; positionals: string[] } = { values: {}, positionals: [] };

/**
 * Parses commandline args for options and positionals
 */
export function loadCmdLineArgs() {
  const args = parseArgs({
    args: Bun.argv,
    // options: enabledOptions,
    strict: false,
    allowPositionals: true
  });

  values = args.values;
  positionals = args.positionals;
}

const commands: { [key: string]: any } = {};

/**
 * Load enabled commands into commands object
 */
export async function registerCommands() {
  const { enabledCommands } = await import("./enabledCommands");
  for (const moduleName in enabledCommands) {
    logger.info(`Enabling commands for ${moduleName}...`);
    commands[moduleName] = enabledCommands[moduleName];
  }
}

/**
 * Recursively traverses the cmds object until it finds a command
 * @param args positionals from commandline args
 * @param cmds command object to look through
 * @returns Either the function or void if no function is found
 */
export const getCommand = (args: string[], cmds = commands): Function | void => {
  if (args.length > 0 && cmds[args[0]]) {
    return getCommand(args.slice(1), cmds[args[0]]);
  }

  if (!(cmds instanceof Function)) {
    logger.error(`Command not found while evaluating "${positionals.slice(2).join(" ")}"`);
    return;
  }

  return cmds;
};

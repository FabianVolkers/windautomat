import { parseArgs } from "util";
import { unlock } from "../modules/bitlocker/bitlocker.logic";
import { config } from "../config";

export let { values, positionals }: { values: any; positionals: string[] } = { values: {}, positionals: [] };

export function loadCmdLineArgs() {
  const args = parseArgs({
    args: Bun.argv,
    options: {},
    strict: true,
    allowPositionals: true
  });

  values = args.values;
  positionals = args.positionals;
}

const commands: any = {
  db: {
    migrate: () => console.log("migrate"),
    init: () => console.log("init"),
    drop: () => console.log("drop")
  },
  matrix: {
    auth: () => console.log("auth")
  }
};

export const getCommand = (args: string[], cmds = commands): Function | void => {
  if (args.length > 0 && cmds[args[0]]) {
    return getCommand(args.slice(1), cmds[args[0]]);
  }

  if (!(cmds instanceof Function)) {
    console.log("error not found");
    return;
  }

  return cmds;
};

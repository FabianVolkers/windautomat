import { parseArgs } from "util";
import { unlock } from "../modules/bitlocker/bitlocker.logic";
import { config } from "../config";

export async function cli(values: any, positionals: string[]) {
  if (!config.BITWARDEN_ACCESS_TOKEN) {
    process.stdout.write("Please enter the master password:");
    let password;
    for await (const line of console) {
      password = line;
      if (await unlock({ password })) {
        break;
      } else {
        process.stdout.write("Incorrect password, try again:");
      }
    }
  } else {
    console.log("Already unlocked, proceeding");
  }

  const cmd = getCommand(positionals.slice(2));
  cmd();
}

export function getCmdLineArgs() {
  const { values, positionals } = parseArgs({
    args: Bun.argv,
    options: {},
    strict: true,
    allowPositionals: true
  });

  console.log(values);
  return { values, positionals };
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

export const getCommand = (args: string[], cmds = commands): Function => {
  if (args.length > 0 && cmds[args[0]]) {
    return getCommand(args.slice(1), cmds[args[0]]);
  }

  if (cmds instanceof Object) {
    console.log("error not found");
  }

  return cmds;
};

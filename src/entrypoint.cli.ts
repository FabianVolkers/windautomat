import { values, positionals, getCommand, registerCommands, loadCmdLineArgs } from "./cli";
import { config } from "./config";
import { unlock } from "./modules/bitlocker/bitlocker.logic";

export async function cliEntrypoint(options = values, args = positionals) {
  if (!config.BITWARDEN_ACCESS_TOKEN) {
    process.stdout.write("Please enter the master password:");

    let password: string;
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

  loadCmdLineArgs();
  if (args.length == 0) {
    args = positionals;
  }

  await registerCommands();

  const cmd = getCommand(args.slice(2));
  if (cmd) cmd();
}

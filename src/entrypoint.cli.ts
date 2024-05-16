import { values, positionals, getCommand, registerCommands, loadCmdLineArgs } from "./cli";
import { config, reloadConfig } from "./config";
import { logger } from "./logger";
import { unlock } from "./modules/encryption/encryption.logic";

export async function cliEntrypoint(options = values, args = positionals) {
  loadCmdLineArgs();
  if (args.length == 0) {
    args = positionals;
  }

  if (positionals[2] === "encryption" && positionals[3] === "lock") {
    const { lock } = await import("./modules/encryption/encryption.cli");
    await lock();

    return;
  }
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

  await reloadConfig();

  await registerCommands();

  const cmd = getCommand(args.slice(2));
  if (cmd) {
    logger.debug(`Starting execution of ${cmd.name}`);
    cmd();
  }
}

import { $ } from "bun";
import { parseArgs } from "util";

const supportedCommands = ["migrate", "drop"];

async function main() {
  const { values, positionals } = parseArgs({
    args: Bun.argv,
    options: {
      start: {
        type: "string"
      },
      end: {
        type: "string"
      }
    },
    strict: true,
    allowPositionals: true
  });

  let command = positionals[2];

  if (!supportedCommands.includes(command)) {
    console.log(`${command} is not a supported command`);
    process.exit();
  }

  command = `${command}.ts`;

  const subCommands = positionals.slice(3).join(" ");

  const flags = Object.keys(values) as [keyof typeof values];

  const flagsString = flags.map((key) => `--${key}=${values[key]}`).join(" ");

  await $`bun run ${__dirname}/${command} ${subCommands} ${flagsString} | bun run pino-pretty -c`;
}

main();

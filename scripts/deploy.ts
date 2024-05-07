import { $ } from "bun";
import { parseArgs } from "util";

const { values, positionals } = parseArgs({
  args: Bun.argv,
  options: {
    user: {
      type: "string",
    },
    target: {
      type: "string",
    },
    version: {
      type: "string",
    },
  },
  strict: true,
  allowPositionals: true,
});

const { user, target } = values;

const sshCommand = `ssh ${user}@${target}`;

async function main() {
  await $`cat scripts/deploy.sh | ${{ raw: sshCommand }} "sh -`;
}

await main();

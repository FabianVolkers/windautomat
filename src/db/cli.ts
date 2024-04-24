import { $ } from 'bun';
import { parseArgs } from "util";
import { logger } from '../logger';

const { values, positionals } = parseArgs({
  args: Bun.argv,
  options: {
    start: {
      type: 'string',
    },
    end: {
      type: 'string',
    },
  },
  strict: true,
  allowPositionals: true,
});

console.log(values, positionals)

const [script, command] = positionals.slice(2,4)

const flags = Object.keys(values) as [keyof typeof values]

const flagsString = flags.map((key) => `--${key}=${values[key]}`).join(' ')

await $`bun run ${__dirname}/${script} ${command} ${flagsString} | bun run src/helpers/pinoPretty.ts`

process.exit()
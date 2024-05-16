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
      default: "latest",
    },
  },
  strict: true,
  allowPositionals: true,
});

const githubToken = Bun.env.GITHUB_TOKEN;

if (!githubToken) {
  console.log("ENV var GITHUB_TOKEN not found");
  console.log("Exiting....");
  process.exit(1);
}

let { user, target, version } = values;

const sshCommand = `ssh ${user}@${target}`;

async function main() {
  if (version === "latest") {
    const res = await fetch(
      "https://api.github.com/repos/FabianVolkers/windautomat/releases/latest",
      {
        headers: {
          Accept: "application/vnd.github+json",
          Authorization: `Bearer ${githubToken}`,
          "X-GitHub-Api-Version": "2022-11-28",
        },
      },
    );

    const data: any = await res.json();

    version = data.tag_name;

    console.log(`Using latest version ${version}`);
  }

  const envVarPrefix = "WINDAUTOMAT_";

  const configVars = Object.entries(Bun.env)
    .filter(([k, v]) => k.startsWith(envVarPrefix))
    .map(([k, v]) => [k.replace(envVarPrefix, ""), v])
    .map(([k, v]) => `export ${k}=${v};`)
    .join(" ");

  await $`cat scripts/deploy.sh | ${{ raw: sshCommand }} \
          "export VERSION=${version}; \
          export GITHUB_TOKEN=${githubToken}; \
          ${{ raw: configVars }}
          bash -"`;
}

await main();

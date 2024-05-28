import { logger } from "../../../logger";

export function parseListUpgradable(stdout: Buffer) {
  const packagesText = stdout.toString().replace("Listing...\n", "");
  const packages = packagesText.split("\n");
  const packObjs = packages
    .filter((value) => value !== "")
    .map((value) => {
      const parts = value.split(" ");
      const [name, repo] = parts[0].split("/");
      const versionInstalled = parts[parts.length - 1].replace("]", "");
      return {
        name: name,
        repo: repo,
        versionAvailable: parts[1],
        versionInstalled,
        arch: parts[2]
      };
    });

  return packObjs;

  const nUpdates = packages.length;

  const updatesAvailable = nUpdates > 0;
  // return {
  //   updatesAvailable,
  //   nUpdates,
  //   packObjs
  // };
}

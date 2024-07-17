export function parseSimulateUpgrade(stdout: Buffer) {
  // const packageUpgradeRegex = /^Inst (\S+) \[(\S+)\] \((\S+)/gm
  // const packageUpgradeRegex = /^Inst (\S+) \[(\S+)\] \((\S+).+repository:(\S+) \[(\S+)\]\)$/gm;
  const packageUpgradeRegex = /^Inst (\S+) \[(\S+)\] \((\S+) (\S+) \[(\S+)\]\)(?: \[\])?$/gm;
  const packagesText = stdout.toString();

  const regexMatches = packagesText.matchAll(packageUpgradeRegex);

  const packages = [];

  for (const match of regexMatches) {
    const [, packageName, versionInstalled, versionAvailable, repo, arch] = match;
    packages.push({
      name: packageName,
      versionAvailable,
      versionInstalled,
      repo,
      arch
    });
  }

  return packages;

  // while(packageUpgradeRegex.test(packagesText)){
  //   console.log(packageUpgradeRegex.lastIndex)

  //   console.log(packagesText.charAt(packageUpgradeRegex.lastIndex))
  // }

  // const packages = packagesText.split("\n");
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

  return;
  return packObjs;

  const nUpdates = packages.length;

  const updatesAvailable = nUpdates > 0;
  // return {
  //   updatesAvailable,
  //   nUpdates,
  //   packObjs
  // };
}

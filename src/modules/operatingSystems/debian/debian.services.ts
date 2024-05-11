import { $ } from "bun";
import type { Machine } from "../../machines/machines.schema";
import { logger } from "../../../logger";

function privateKeyFileName(machineId: string) {
  return `/tmp/${machineId}.privkey`;
}

async function createPrivateKeyFile(machine: Machine) {
  const { getSecret } = await import("../../../bitwarden");

  logger.debug(`Getting private key for machine ${machine.id} from bitwarden`);
  let privateKey = (await getSecret(machine.ssh_private_key__bitwarden_secret_id)) as string;

  if (!privateKey.endsWith("\n")) privateKey = privateKey + "\n";

  const filename = privateKeyFileName(machine.id);

  await $`touch ${filename} && chmod 0600 ${filename}`;
  await Bun.write(filename, privateKey);

  if (await Bun.file(filename).exists()) {
    logger.debug(`Wrote private key from bitwarden to ${filename}`);
  }
}

export async function sendCommandOverSsh(machine: Machine, command: string, screenSession?: string) {
  let session = screenSession;
  if (!session) {
    session = crypto.randomUUID();
  }

  const privateKeyFile = Bun.file(`${privateKeyFileName(machine.id)}`);

  if (!(await privateKeyFile.exists())) {
    logger.info(`No private key found for machine ${machine.id}`);
    await createPrivateKeyFile(machine);
  }

  await $`ssh -oStrictHostKeyChecking=no -oIdentitiesOnly=yes -i ${privateKeyFile} windautomat@${machine.fqdn} \
        screen ${screenSession ? "-x" : "-S"} ${session} "${command}"`;

  return session;
}

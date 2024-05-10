import { $ } from "bun";
import type { Machine } from "../../machines/machines.schema";
import { logger } from "../../../logger";
import { getSecret } from "../../../bitwarden";

function privateKeyFileName(machineId: string) {
  return `/tmp/${machineId}.privkey`;
}

async function createPrivateKeyFile(machine: Machine) {
  const privkey = (await getSecret(machine.ssh_private_key__bitwarden_secret_id)) as string;

  const privkeyFile = Bun.file(privateKeyFileName(machine.id));

  await Bun.write(privateKeyFileName(machine.id), privkey);
}

export async function sendCommandOverSsh(machine: Machine, command: string, screenSession?: string) {
  let session = screenSession;
  if (!session) {
    session = crypto.randomUUID();
  }

  const privateKeyFile = Bun.file(`${privateKeyFileName(machine.id)}`);

  if (!(await privateKeyFile.exists())) {
    logger.info(`Not private key found for machine ${machine.id}`);
    await createPrivateKeyFile(machine);
  }

  await $`ssh -i ${privateKeyFile} windautomat@${machine.fqdn} \
        screen ${screenSession ? "-x" : "-S"} ${session} "${command}"`;

  return session;
}

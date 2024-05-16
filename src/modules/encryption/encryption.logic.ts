import { config } from "../../config";
import { cryptr } from "../../cryptr";
import { logger } from "../../logger";

export async function unlock(params: { password: string }, services = { cryptr }) {
  const { password } = params;
  const { cryptr } = services;

  // check if secret file exists
  const masterKeyFile = Bun.file(config.ENCRYTPED_MASTER_KEY_FILE);

  if (!(await masterKeyFile.exists())) {
    logger.error("Master password does not exist, create one using the lock method");
    return false;
  }

  const decrypted = await cryptr.decrypt(password);

  if (decrypted) {
    config.BITWARDEN_ACCESS_TOKEN = decrypted;
    logger.info("Successfully unlocked master key");
    return true;
  } else {
    logger.error("Unable to unlock master key");
    return false;
  }
}

export async function lock(params: { password: string; secret: string }, services = { cryptr }) {
  const { cryptr } = services;

  const { password, secret } = params;

  // check if secret file exists
  const masterKeyFile = Bun.file(config.ENCRYTPED_MASTER_KEY_FILE);

  if (await masterKeyFile.exists()) {
    logger.debug("Master key file already exists");
    return false;
  }

  logger.info("Encrypting secret with new password");

  // encrypt secret with new password
  await cryptr.encrypt(password, secret);

  config.BITWARDEN_ACCESS_TOKEN = secret;

  return true;
}

export async function updatePassword(
  params: { oldPassword: string; newPassword: string },
  services = { cryptr }
) {
  const { cryptr } = services;

  const { oldPassword, newPassword } = params;

  const secret = await cryptr.decrypt(oldPassword);

  if (!secret) {
    logger.warn("Invalid password");
    return false;
  }

  await cryptr.encrypt(newPassword, secret);

  return true;
}

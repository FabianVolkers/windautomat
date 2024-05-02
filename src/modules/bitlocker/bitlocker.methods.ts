import { config } from "../../config";
import type { ValidConfig } from "../../config/config.schema";
import { logger } from "../../logger";
import type { IServerParams } from "../../rpc";

export async function unlock(params: { password: string }, serverParams: IServerParams) {
  const { password } = params;
  const { cryptr } = serverParams.services;

  const decrypted = await cryptr.decrypt(password);

  if (decrypted) {
    const conf = config as ValidConfig;
    conf.BITWARDEN_ACCESS_TOKEN = decrypted;
    logger.info("Successfully unlocked master key");
    config.UNLOCKED = true;
    return "success";
  } else {
    logger.error("Unable to unlock master key");
  }
}

export async function lock(params: { password: string; secret: string }, serverParams: IServerParams) {
  const { cryptr } = serverParams.services;

  const { password, secret } = params;

  // check if secret file exists
  const masterKeyFile = Bun.file(config.ENCRYTPED_MASTER_KEY_FILE);

  if (await masterKeyFile.exists()) {
    logger.debug("Master key file already exists");
    return "Not overwriting existing key, use updatePassword method";
  }

  logger.info("Encrypting secret with new password");

  // encrypt secret with new password
  await cryptr.encrypt(password, secret);

  const conf = config as ValidConfig;

  conf.BITWARDEN_ACCESS_TOKEN = secret;
  conf.UNLOCKED = true;

  return "success";
}

export async function updatePassword(params: { oldPassword: string; newPassword: string }, serverParams: IServerParams) {
  const { cryptr } = serverParams.services;

  const { oldPassword, newPassword } = params;

  const secret = await cryptr.decrypt(oldPassword);

  if (!secret) {
    logger.warn("Invalid password");
    return "invalid Password";
  }

  await cryptr.encrypt(newPassword, secret);

  return "success";
}

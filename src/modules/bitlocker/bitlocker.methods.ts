import { config } from "../../config";
import type { ValidConfig } from "../../config/config.schema";
import { logger } from "../../logger";
import type { IServerParams } from "../../rpc";

export async function unlock(params: { password: string }, serverParams: IServerParams) {
  const { password } = params;
  const { cryptr } = serverParams.services;

  const decrypted = await cryptr.decrypt(password);

  if (decrypted) {
    const conf = config as ValidConfig
    // process.env.MASTER_KEY = decrypted;
    conf.BITWARDEN_ACCESS_TOKEN = decrypted;
    logger.info("Successfully unlocked master key");
    config.UNLOCKED = true;
    return "success";
  } else {
    logger.error("Unable to unlock master key");
  }
}

export async function lock(params: { oldPassword?: string; newPassword: string; secret: string }, serverParams: IServerParams) {
  const { cryptr } = serverParams.services;

  const { oldPassword, newPassword, secret } = params;

  // check if secret file exists
  const masterKeyFile = Bun.file(config.ENCRYTPED_MASTER_KEY_FILE);

  if (await masterKeyFile.exists()) {
    // try unlock with oldPassword
    logger.debug("Master key file exists");
    if (!oldPassword) {
      const msg = "Cannot replace master key without old password";
      logger.warn(msg);
      return msg;
    }

    if (!(await cryptr.decrypt(oldPassword!))) {
      logger.warn("Invalid password");
      return "invalid Password";
    }
  }

  logger.info("Encrypting secret with new password");

  // encrypt secret with new password
  await cryptr.encrypt(newPassword, secret);

  const conf = config as ValidConfig

  conf.BITWARDEN_ACCESS_TOKEN = secret;

  return "Successfully created new encrypted master key";
}

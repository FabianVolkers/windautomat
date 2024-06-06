import type { IServerParams, UnlockServerParams } from "../../rpc";
import * as encryption from "./encryption.logic";

export async function unlock(params: { password: string }, serverParams: UnlockServerParams) {
  if (await encryption.unlock(params, serverParams.services)) {
    return "success";
  } else {
    return "invalid password";
  }
}

export async function lock(params: { password: string; secret: string }, serverParams: UnlockServerParams) {
  if (await encryption.lock(params, serverParams.services)) {
    return "success";
  } else {
    return "Not overwriting existing key, use updatePassword method";
  }
}

export async function updatePassword(
  params: { oldPassword: string; newPassword: string },
  serverParams: IServerParams
) {
  if (await encryption.updatePassword(params, serverParams.services)) {
    return "success";
  } else {
    return "invalid password";
  }
}

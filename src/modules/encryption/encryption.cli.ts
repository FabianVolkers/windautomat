import { cryptr } from "../../cryptr";
import { getUserInput } from "../../helpers/cli";
import * as encryption from "./encryption.logic";

export async function lock(services = { cryptr }) {
  const secret = await getUserInput("Please enter the secret to be encrypted: ", true);
  const password = await getUserInput("Please enter the master password: ", true);

  if (password !== "" && secret !== "") {
    await encryption.lock({ password, secret }, services);
  } else {
    process.stdout.write("Password and secret cannot be empty, try again");
  }
}

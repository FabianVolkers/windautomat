import { cryptr } from "../../cryptr";
import * as encryption from "./encryption.logic";

export async function lock(services = { cryptr }) {
  process.stdout.write("Please enter the secret to be encrypted: ");

  let secret = "";
  for await (const line of console) {
    secret = line;
    break;
  }

  process.stdout.write("Please enter the master password: ");

  let password = "";
  for await (const line of console) {
    password = line;
    break;
  }

  if (password !== "" && secret !== "") {
    await encryption.lock({ password, secret }, services);
  } else {
    process.stdout.write("Password and secret cannot be empty, try again");
  }
}

import { question } from "readline-sync";

export async function getUserInput(prompt: string, password = false) {
  const value = question(prompt, {
    hideEchoBack: password
  });

  return value;
}

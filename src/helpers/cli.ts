export async function getUserInput(prompt: string) {
  process.stdout.write(prompt);
  let value = "";
  for await (const line of console) {
    value = line;
    break;
  }

  return value;
}

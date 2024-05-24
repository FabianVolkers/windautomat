// import { question } from "readline-sync";

// export async function getUserInput(prompt: string, password = false) {
//   const value = question(prompt, {
//     hideEchoBack: password
//   });

//   return value;
// }

export async function getUserInput(prompt: string, password = false) {
  const stdinIterator = process.stdin.iterator();

  process.stdout.write(prompt);

  const answer = (await stdinIterator.next()).value.toString().trimEnd();

  return answer;
}

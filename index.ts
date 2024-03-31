import { $ } from "bun";
import figlet from "figlet";
import { OPNsense } from "./src/modules/opnsense";

console.log(figlet.textSync("WindAutomat"));

// const OPNSENSE_URL = process.env.OPNSENSE_URL;
// const OPNSENSE_API_KEY = process.env.OPNSENSE_API_KEY;
// const OPNSENSE_API_SECRET = process.env.OPNSENSE_API_SECRET;

// await OPNsense.checkForUpdate({
//     OPNSENSE_URL: OPNSENSE_URL as string,
//     OPNSENSE_API_KEY: OPNSENSE_API_KEY as string,
//     OPNSENSE_API_SECRET: OPNSENSE_API_SECRET as string
// })

const modules = {
    OPNsense,

}

const opnsense = modules["OPNsense"]


const config = await opnsense.loadConfig("opnsense.oer")

console.log(config)
console.log(typeof opnsense)

console.log(typeof OPNsense)
import { $ } from "bun";
import figlet from "figlet";

// const OPNSENSE_URL = process.env.OPNSENSE_URL;
// const OPNSENSE_API_KEY = process.env.OPNSENSE_API_KEY;
// const OPNSENSE_API_SECRET = process.env.OPNSENSE_API_SECRET;
// await OPNsense.checkForUpdate({
//     OPNSENSE_URL: OPNSENSE_URL as string,
//     OPNSENSE_API_KEY: OPNSENSE_API_KEY as string,
//     OPNSENSE_API_SECRET: OPNSENSE_API_SECRET as string
// })
// const modules = {
//     OPNsense,
// }
// const opnsense = modules["OPNsense"]
// const config = await opnsense.loadConfig("opnsense.oer")
import { initialConfig } from "./config";
import { startHttpServer, startUnlockServer, } from "./http";
import { setupMatrixIntegration } from "./integrations/matrix";
import { logger } from "./logger";
import { OPNsense } from "./modules/applications/opnsense";
import { registerMethods, registerUnlock } from "./modules";
import { server } from "./rpc";

console.log(figlet.textSync("WindAutomat"));
console.log(initialConfig)

const PORT = initialConfig.PORT || 8080;
logger.info(`Starting server on port ${PORT}...`);

// client.start().then(() => logger.info("Matrix Client started!"));

// setupMatrixIntegration();

// import { sendMessage } from "./integrations/matrix/message";
// sendMessage("updateAvailable", {instance: "opnsense.oer", updateUrl: "https//:frontend.com"})

// before unlock
logger.info("Starting unlock server")
registerUnlock(server);
const unlockServer = startUnlockServer(PORT);
// start server

let i = 0

const intervalID = setInterval(() => {
    i ++;
    if(initialConfig.UNLOCKED){
        // start server with all methods
        logger.info("Starting full server")
        startServer()
    } else {
        if(i%5 === 0) logger.info("Waiting for unlock")
    }
}, 1000)

async function startServer(id: Timer = intervalID){
    clearInterval(id);
    unlockServer.stop();
    registerMethods(server);
    // register methods
    startHttpServer(PORT);
}


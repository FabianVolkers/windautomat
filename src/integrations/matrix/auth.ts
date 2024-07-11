// import { MatrixAuth } from "matrix-bot-sdk";

// import { config, reloadConfig, loadInitialConfig } from "../../config";
// import { logger } from "../../logger";
// import type { ValidConfig } from "../../config/config.schema";

// // This will be the URL where clients can reach your homeserver. Note that this might be different
// // from where the web/chat interface is hosted. The server must support password registration without
// // captcha or terms of service (public servers typically won't work).

// async function matrixLogin() {
//   await loadInitialConfig();
//   await reloadConfig();
//   const homeserverUrl = (config as ValidConfig).MATRIX_HOMESERVER_URL;

//   if (!homeserverUrl) throw new Error("Matrix homeserver url is missing from config");
//   const auth = new MatrixAuth(homeserverUrl);
//   const username = process.env.MATRIX_USERNAME || "";
//   const password = process.env.MATRIX_PASSWORD || "";

//   console.log(username, password);
//   const client = await auth.passwordLogin(username, password);

//   console.log(client.accessToken);

//   logger.debug(`Copy this access token to your bot's config: ${client.accessToken}`);
//   (config as ValidConfig).MATRIX_ACCESS_TOKEN = client.accessToken;

//   return client.accessToken;
// }

// matrixLogin().then(async (accessToken: string) => {
//   // write accesstoken to .env
//   logger.debug("Writing matrix access token to .env");
//   const path = "./.env";
//   const file = Bun.file(path);
//   const text = await file.text();

//   const withAccessToken = text.replace(/MATRIX_ACCESS_TOKEN=.+/g, `MATRIX_ACCESS_TOKEN=${accessToken}`);

//   Bun.write(file, withAccessToken);
// });

import { MatrixAuth } from "matrix-bot-sdk";
import { config } from "../../config";
import { logger } from "../../logger";

// This will be the URL where clients can reach your homeserver. Note that this might be different
// from where the web/chat interface is hosted. The server must support password registration without
// captcha or terms of service (public servers typically won't work).

export async function matrixLogin(){
    const homeserverUrl = config.MATRIX_HOMESERVER_URL;
    
    const auth = new MatrixAuth(homeserverUrl);
    const username = process.env.MATRIX_USERNAME || "";
    const password = process.env.MATRIX_PASSWORD || "";

    console.log(username, password)
    const client = await auth.passwordLogin(username, password);

    console.log(client.accessToken)
    
    logger.debug(`Copy this access token to your bot's config: ${client.accessToken}`);
    config.MATRIX_ACCESS_TOKEN = client.accessToken;

}
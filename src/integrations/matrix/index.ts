import { MatrixClient, SimpleFsStorageProvider, AutojoinRoomsMixin} from 'matrix-bot-sdk';

import { config } from '../../config';
import { logger } from '../../logger';

const homeserverUrl = config.MATRIX_HOMESERVER_URL;
const accessToken = config.MATRIX_ACCESS_TOKEN;

const storage = new SimpleFsStorageProvider("bot.json");

export const client = new MatrixClient(homeserverUrl, accessToken, storage);
AutojoinRoomsMixin.setupOnClient(client);

client.start().then(() => logger.info("Matrix Client started!"));
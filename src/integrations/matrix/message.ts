import { client } from ".";
import { config } from "../../config";
import type { ValidConfig } from "../../config/config.schema";
import { logger } from "../../logger";

type MessageTemplates = "updateAvailable" | "updateSuccess";

interface MessageParams {
  instance: string;
  updateUrl: string;
  autoUpdate?: boolean;
  updateTime?: string;
}

const messageTemplates = {
  updateAvailable: (params: MessageParams) => {
    return `
        <h1>Update Notification</h1>
        <p>Update avaible for ${params.instance}</p>
        <p>${params.autoUpdate ? "Update scheduled for tonight" : "Auto update disabled, schedule manually"}</p>
        <p>Details: ${params.updateUrl}</p>
        `;
  },
  updateSuccess: (params: MessageParams) => {
    return `<h1>Update Success</h1>`;
  }
};

export async function sendMessage(kind: MessageTemplates, params: MessageParams) {
  if (messageTemplates[kind] === undefined) {
    throw new Error(`Message kind ${kind} does not exists`);
  }

  const template = messageTemplates[kind];

  const roomId = (config as ValidConfig).MATRIX_ROOM_ID;

  if (!roomId) throw new Error("Missing matrix room ID");

  await client.sendHtmlText(roomId, template(params));
}

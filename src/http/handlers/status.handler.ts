import type { Handler } from "..";
import { config } from "../../config";

export const statusHandler: Handler = async (req) => {
  const response = new Response(config.UNLOCKED ? "unlocked" : "locked", { status: 200 });
  return response;
};

import type { Handler } from "..";
import { config } from "../../config";

export const statusLockedHandler: Handler = async (req) => {
  const response = new Response("locked", { status: 200 });
  return response;
};

export const statusUnlockedHandler: Handler = async (req) => {
  const response = new Response("unlocked", { status: 200 });
  return response;
};

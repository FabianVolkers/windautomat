import type { Handler } from "..";

export const optionsRequestHandler: Handler = async () => {
  return new Response("ok!", { status: 200 });
};

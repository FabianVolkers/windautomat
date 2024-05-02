
import type { Handler } from "..";

export const optionsRequestHandler: Handler = async (req) => {

  return new Response("ok!", {status: 200})

};

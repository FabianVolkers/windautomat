import type { Handler } from "..";

export const redirect =
  (to: string, status: 301 | 302 | 303 | 307 | 308): Handler =>
  async () => {
    return Response.redirect(to, status);
  };

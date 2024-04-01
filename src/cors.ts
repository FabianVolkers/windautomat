import { cors } from "@giesf/micro-slim";

import { config } from "./config";

export const corsWrapper = cors({
  origin: config.CORS_ORIGIN
});

import { z } from "zod";

import type { AbstractParams } from "../../types";

export const configSchema = z.object({
  OPNSENSE_URL: z.string().url(),
  OPNSENSE_API_KEY: z.string(),
  OPNSENSE_API_SECRET: z.string()
});

export type OPNsenseParams = AbstractParams & z.infer<typeof configSchema>;

// export type OPNsenseConfig = AbstractConfig & {
//     OPNSENSE_URL: string;
//     OPNSENSE_API_KEY: string;
//     OPNSENSE_API_SECRET: string;
//   };

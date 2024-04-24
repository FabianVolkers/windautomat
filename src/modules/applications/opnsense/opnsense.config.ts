import { z } from "zod";

import type { AbstractConfig } from "../..";

export const configSchema = z.object({
  OPNSENSE_URL: z.string().url(),
  OPNSENSE_API_KEY: z.string(),
  OPNSENSE_API_SECRET: z.string()
});

export type OPNsenseConfig = AbstractConfig & z.infer<typeof configSchema>;

// export type OPNsenseConfig = AbstractConfig & {
//     OPNSENSE_URL: string;
//     OPNSENSE_API_KEY: string;
//     OPNSENSE_API_SECRET: string;
//   };

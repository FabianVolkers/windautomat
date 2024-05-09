import { z } from "zod";

export const applicationSchema = z.object({
  id: z.string().uuid(),
  name: z.string().max(80),
  version_available: z.string().regex(/^v\d+\.\d+\.\d+/),
  config_table: z.string(), // TODO: change to enum from config_tables
  includes_os_upgrade: z.boolean().default(false)
});

export type Application = z.infer<typeof applicationSchema>;

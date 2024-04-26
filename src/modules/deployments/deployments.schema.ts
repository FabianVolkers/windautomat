import { z } from "zod";

export const deploymentSchema = z.object({
    id: z.string(),
    application_id: z.string(),
    operating_system_id: z.string(),
    name: z.string(),
    version_installed: z.string(),
    auto_update: z.boolean().default(false)
  });
  
  export type Deployment = z.infer<typeof deploymentSchema>;
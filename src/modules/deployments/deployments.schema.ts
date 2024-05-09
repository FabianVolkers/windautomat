import { z } from "zod";
import { schemaExtensions } from "../zodSchemaExtensions";

export const deploymentSchema = z.object({
  id: z.string().uuid(),
  application_id: z.string().uuid(),
  version_installed: schemaExtensions.semver,
  auto_update: z.boolean().default(false),
  machine_id: z.string().uuid()
});

export type Deployment = z.infer<typeof deploymentSchema>;

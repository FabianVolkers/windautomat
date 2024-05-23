import { z } from "zod";
import { schemaExtensions } from "../zodSchemaExtensions";

export const operatingSystemSchema = z.object({
  id: z.string().uuid(),
  name: z.string().max(36),
  version_available: schemaExtensions.semver,
  module_name: z.string().max(128)
});

export type OperatingSystem = z.infer<typeof operatingSystemSchema>;

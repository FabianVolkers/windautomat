import { z } from "zod";
import { schemaExtensions } from "../zodSchemaExtensions";

export const hypervisorSchema = z.object({
  id: z.string().uuid(),
  fqdn: schemaExtensions.fqdn,
  node_name: z.string().max(128),
  pve_token_id: z.string().max(64),
  pve_secret__bitwarden_secret_id: z.string().uuid(),
  pve_backup_storage: z.string().max(128)
});

export type Hypervisor = z.infer<typeof hypervisorSchema>;

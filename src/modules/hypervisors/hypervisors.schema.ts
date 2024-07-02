import { z } from "zod";
import { schemaExtensions } from "../zodSchemaExtensions";

const abstractHypervisorSchema = z.object({
  id: z.string().uuid(),
  fqdn: schemaExtensions.fqdn,
  node_name: z.string().max(128),
  pve_backup_storage: z.string().max(128),
  pve_storage_pool: z.string().max(128),
  pve_token_id: z.string().max(64)
});

export const hypervisorSchemaDB = abstractHypervisorSchema.merge(
  z.object({
    pve_secret__bitwarden_secret_id: z.string().uuid()
  })
);

export const hypervisorSchema = abstractHypervisorSchema.merge(
  z.object({
    pve_secret: z.string().uuid()
  })
);

const hypervisorIdSchema = hypervisorSchema.pick({ id: true });

export const hypervisorDeleteDTOSchema = hypervisorIdSchema;
export type HypervisorDeleteDTO = z.infer<typeof hypervisorDeleteDTOSchema>;

export const hypervisorGetOneDTOSchema = hypervisorIdSchema;
export type HypervisorGetOneDTO = z.infer<typeof hypervisorGetOneDTOSchema>;

export const hypervisorGetManyDTOSchema = hypervisorSchemaDB.partial();
export type HypervisorGetManyDTO = z.infer<typeof hypervisorGetManyDTOSchema>;

export const hypervisorCreateDTOSchema = hypervisorSchemaDB.omit({ id: true });
export type HypervisorCreateDTO = z.infer<typeof hypervisorCreateDTOSchema>;

export const hypervisorUpdateDTOSchema = hypervisorSchemaDB.partial().required({ id: true });
export type HypervisorUpdateDTO = z.infer<typeof hypervisorUpdateDTOSchema>;

export type HypervisorDB = z.infer<typeof hypervisorSchemaDB>;
export type Hypervisor = z.infer<typeof hypervisorSchema>;

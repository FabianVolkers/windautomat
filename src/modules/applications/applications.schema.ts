import { z } from "zod";
import { schemaExtensions } from "../zodSchemaExtensions";

export const applicationSchema = z.object({
  id: z.string().uuid(),
  name: z.string().max(80),
  version_available: schemaExtensions.semver,
  config_table: z.string(), // TODO: change to enum from config_tables
  includes_os_upgrade: z.boolean().default(false),
  module_name: z.string().max(128)
});

export type Application = z.infer<typeof applicationSchema>;

export const applicationCreateDTOSchema = applicationSchema.omit({ id: true });

export type ApplicationCreateDTO = z.infer<typeof applicationCreateDTOSchema>;

export const applicationUpdateDTOSchema = applicationSchema.partial().required({ id: true });

export type ApplicationUpdateDTO = z.infer<typeof applicationUpdateDTOSchema>;

export const applicationIdSchema = applicationSchema.pick({ id: true });

export type ApplicationID = z.infer<typeof applicationIdSchema>;

export const applicationGetOneDTOSchema = applicationIdSchema;

export type ApplicationGetOneDTO = z.infer<typeof applicationGetOneDTOSchema>;

export const applicationGetMultiDTOSchema = applicationSchema.partial();

export type ApplicationGetMultiDTO = z.infer<typeof applicationGetMultiDTOSchema>;

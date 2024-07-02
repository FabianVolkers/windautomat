import { z } from "zod";
import { schemaExtensions } from "../zodSchemaExtensions";

export const operatingSystemSchema = z.object({
  id: z.string().uuid(),
  name: z.string().max(36),
  version_available: schemaExtensions.semver,
  module_name: z.string().max(128)
});

export type OperatingSystem = z.infer<typeof operatingSystemSchema>;

export const operatingSystemCreateDTOSchema = operatingSystemSchema.omit({ id: true });

export type OperatingSystemCreateDTO = z.infer<typeof operatingSystemCreateDTOSchema>;

export const operatingSystemUpdateDTOSchema = operatingSystemSchema.partial().required({ id: true });

export type OperatingSystemUpdateDTO = z.infer<typeof operatingSystemUpdateDTOSchema>;

const operatingSystemIdSchema = operatingSystemSchema.pick({ id: true });

export const operatingSystemGetOneDTOSchema = operatingSystemIdSchema;
export type OperatingSystemGetOneDTO = z.infer<typeof operatingSystemGetOneDTOSchema>;

export const operatingSystemGetMultiDTOSchema = operatingSystemSchema.partial();
export type OperatingSystemGetMultiDTO = z.infer<typeof operatingSystemGetMultiDTOSchema>;

export const operatingSystemDeleteDTOSchema = operatingSystemIdSchema;
export type OperatingSystemDeleteDTO = z.infer<typeof operatingSystemDeleteDTOSchema>;

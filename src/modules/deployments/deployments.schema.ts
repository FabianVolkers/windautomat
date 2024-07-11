import { z } from "zod";
import { schemaExtensions } from "../zodSchemaExtensions";

export const deploymentSchema = z.object({
  id: z.string().uuid(),
  application_id: z.string().uuid(),
  version_installed: schemaExtensions.semver,
  auto_update: z.boolean().default(false),
  machine_id: z.string().uuid(),
  application_update_available: z.boolean().default(false),
  last_update_check: z.string().datetime().optional().nullable(),
  last_update: z.string().datetime().optional().nullable()
});

export type Deployment = z.infer<typeof deploymentSchema>;

export const deploymentCreateDTOSchema = deploymentSchema.omit({
  id: true,
  last_update: true,
  last_update_check: true
});

export type DeploymentCreateDTO = z.infer<typeof deploymentCreateDTOSchema>;

export const deploymentUpdateDTOSchema = deploymentSchema
  .omit({ last_update: true, last_update_check: true })
  .partial()
  .required({ id: true });

export type DeploymentUpdateDTO = z.infer<typeof deploymentUpdateDTOSchema>;

const deploymentIdSchema = deploymentSchema.pick({ id: true });

export const deploymentGetOneDTOSchema = deploymentIdSchema;
export type DeploymentGetOneDTO = z.infer<typeof deploymentGetOneDTOSchema>;

export const deploymentDeleteDTOSchema = deploymentIdSchema;
export type DeploymentDeleteDTO = z.infer<typeof deploymentDeleteDTOSchema>;

export const deploymentGetManyDTOSchema = deploymentSchema.partial();
export type DeploymentGetManyDTO = z.infer<typeof deploymentGetManyDTOSchema>;

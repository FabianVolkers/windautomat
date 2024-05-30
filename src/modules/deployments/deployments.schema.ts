import { z } from "zod";
import { schemaExtensions } from "../zodSchemaExtensions";

export const deploymentSchema = z.object({
  id: z.string().uuid(),
  application_id: z.string().uuid(),
  version_installed: schemaExtensions.semver,
  auto_update: z.boolean().default(false),
  machine_id: z.string().uuid(),
  application_update_available: z.boolean().default(false)
});

export type Deployment = z.infer<typeof deploymentSchema>;

export const deploymentCreationDTOSchema = deploymentSchema.omit({ id: true });

export type DeploymentCreationDTO = z.infer<typeof deploymentCreationDTOSchema>;

export const deploymentUpdateDTOSchema = deploymentSchema.partial().required({ id: true });

export type DeploymentUpdateDTO = z.infer<typeof deploymentUpdateDTOSchema>;

export const deploymentIdSchema = deploymentSchema.pick({ id: true });

export type DeploymentID = z.infer<typeof deploymentIdSchema>;

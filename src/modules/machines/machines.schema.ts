import { z } from "zod";
import { schemaExtensions } from "../zodSchemaExtensions";

export const machineSchema = z.object({
  id: z.string().uuid(),
  type: z.enum(["baremetal", "virtual"]),
  operating_system_id: z.string().uuid(),
  fqdn: schemaExtensions.fqdn,
  vm_id: z.number().int().positive().optional().nullable(),
  hypervisor_id: z.string().uuid().optional().nullable(),
  operating_system_update_available: z.boolean().default(false),
  ssh_private_key__bitwarden_secret_id: z.string().uuid(),
  last_update_check: z.string().datetime().optional().nullable(),
  last_update: z.string().datetime().optional().nullable()
});

export type Machine = z.infer<typeof machineSchema>;

export const machineUpdateDTOSchema = machineSchema
  .omit({ last_update: true, last_update_check: true })
  .partial()
  .required({ id: true });

export type MachineUpdateDTO = z.infer<typeof machineUpdateDTOSchema>;

export const machineCreateDTOSchema = machineSchema.omit({
  id: true,
  last_update: true,
  last_update_check: true
});

export type MachineCreateDTO = z.infer<typeof machineCreateDTOSchema>;

const machineIdSchema = machineSchema.pick({ id: true });

export const machineGetOneDTOSchema = machineIdSchema;
export type MachineGetOneDTO = z.infer<typeof machineGetOneDTOSchema>;

export const machineGetManyDTOSchema = machineSchema.partial();
export type MachineGetManyDTO = z.infer<typeof machineGetManyDTOSchema>;

export const machineDeleteDTOSchema = machineIdSchema;
export type MachineDeleteDTO = z.infer<typeof machineDeleteDTOSchema>;

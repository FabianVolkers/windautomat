import { z } from "zod";
import { schemaExtensions } from "../zodSchemaExtensions";

export const machineSchema = z.object({
  id: z.string().uuid(),
  type: z.enum(["baremetal", "virtual"]),
  operating_system_id: z.string().uuid(),
  fqdn: schemaExtensions.fqdn,
  ssh_private_key__bitwarden_secret_id: z.string().uuid(),
  ssh_private_key_password__bitwarden_secret_id: z.string().uuid(),
  sudo_password__bitwarden_secret_id: z.string().uuid(),
  vm_id: z.number().int().positive().optional(),
  hypervisor_id: z.string().uuid().optional(),
  operating_system_update_available: z.boolean().default(false)
});

export type Machine = z.infer<typeof machineSchema>;

export const machineUpdateDTOSchema = machineSchema.partial().required({ id: true });

export type MachineUpdateDTO = z.infer<typeof machineUpdateDTOSchema>;

export const machineCreateDTOSchema = machineSchema.omit({ id: true });

export type MachineCreateDTO = z.infer<typeof machineCreateDTOSchema>;

export const machineIdSchema = machineSchema.pick({ id: true });

export type MachineID = z.infer<typeof machineIdSchema>;

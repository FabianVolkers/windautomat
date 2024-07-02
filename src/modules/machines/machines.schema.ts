import { z } from "zod";
import { schemaExtensions } from "../zodSchemaExtensions";

const abstractMachineSchema = z.object({
  id: z.string().uuid(),
  type: z.enum(["baremetal", "virtual"]),
  operating_system_id: z.string().uuid(),
  fqdn: schemaExtensions.fqdn,
  vm_id: z.number().int().positive().optional(),
  hypervisor_id: z.string().uuid().optional(),
  operating_system_update_available: z.boolean().default(false)
});

export const machineSchemaDB = abstractMachineSchema.merge(
  z.object({
    ssh_private_key__bitwarden_secret_id: z.string().uuid()
  })
);

export const machineSchema = abstractMachineSchema.merge(
  z.object({
    ssh_private_key: z.string()
  })
);

export type Machine = z.infer<typeof machineSchema>;

export const machineUpdateDTOSchema = machineSchemaDB.partial().required({ id: true });

export type MachineUpdateDTO = z.infer<typeof machineUpdateDTOSchema>;

export const machineCreateDTOSchema = machineSchemaDB.omit({ id: true });

export type MachineCreateDTO = z.infer<typeof machineCreateDTOSchema>;

const machineIdSchema = machineSchemaDB.pick({ id: true });

export const machineGetOneDTOSchema = machineIdSchema;
export type MachineGetOneDTO = z.infer<typeof machineGetOneDTOSchema>;

export const machineGetManyDTOSchema = machineSchemaDB.partial();
export type MachineGetManyDTO = z.infer<typeof machineGetManyDTOSchema>;

export const machineDeleteDTOSchema = machineIdSchema;
export type MachineDeleteDTO = z.infer<typeof machineDeleteDTOSchema>;

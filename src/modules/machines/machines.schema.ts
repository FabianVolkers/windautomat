import { z } from "zod";

export const machineSchema = z.object({
  id: z.string().uuid(),
  type: z.enum(["baremetal", "virtual"]),
  operating_system_id: z.string().uuid(),
  fqdn: z.string().regex(/^(?=.{1,255}$)[0-9A-Za-z](?:(?:[0-9A-Za-z]|-){0,61}[0-9A-Za-z])?(?:\.[0-9A-Za-z](?:(?:[0-9A-Za-z]|-){0,61}[0-9A-Za-z])?)*\.?$/),
  ssh_private_key__bitwarden_secret_id: z.string().uuid(),
  ssh_private_key_password__bitwarden_secret_id: z.string().uuid(),
  sudo_password__bitwarden_secret_id: z.string().uuid(),
  vm_id: z.number().int().positive().optional(),
  hypervisor_id: z.string().uuid().optional()
});

export type Machine = z.infer<typeof machineSchema>;

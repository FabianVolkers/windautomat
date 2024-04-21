import {z} from 'zod';

export const applicationSchema = z.object({
    id: z.string(),
    name: z.string(),
    version_available: z.string(), // todo version string regex
    config_table: z.enum(["config_opnsense", "config_debian", "config_nixos"]),
    application_module: z.enum(["OPNsense"])
    // service_module: z.enum([moduleEnum[0], ...moduleEnum.slice(1)])
})

export type Application = z.infer<typeof applicationSchema>;
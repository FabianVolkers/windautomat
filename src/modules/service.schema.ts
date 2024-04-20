import {z} from 'zod';
import { modules } from '.';

const moduleEnum = Object.keys(modules);

export const serviceSchema = z.object({
    id: z.string(),
    name: z.string(),
    version_available: z.string(), // todo version string regex
    config_table: z.enum(["config_opnsense", "config_debian", "config_nixos"]),
    service_module: z.enum(["OPNsense"])
    // service_module: z.enum([moduleEnum[0], ...moduleEnum.slice(1)])
})


export type Service = z.infer<typeof serviceSchema>;


export const instanceSchema = z.object({
    id: z.string(),
    service_id: z.string(),
    name: z.string(),
    version_installed: z.string(),
    auto_update: z.boolean().default(false),
})

export type Instance = z.infer<typeof instanceSchema>;
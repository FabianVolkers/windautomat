import { z } from "zod";

export const operatingSystemSchema = z.object({});

export type OperatingSystem = z.infer<typeof operatingSystemSchema>;

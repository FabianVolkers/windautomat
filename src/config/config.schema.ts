import { z } from "zod";

export const secrets = ["POSTGRES_URI", "MATRIX_ACCESS_TOKEN"];

// configSchema.shape.MATRIX_ACCESS_TOKEN, configSchema.shape.POSTGRES_URI

export const configSchema = z.object({
  PORT: z
    .string()
    .regex(/^\d+$/)
    .transform((v) => parseInt(v)).default("8000"),
  // JWKS_URL: z.string().url(),
  // JWT_AUDIENCE: z.string().optional(),
  POSTGRES_URI: z.string().url().default("postgres://windautomat:windautomat@localhost:5432/database"),
  POSTGRES_HOST: z.string().default("localhost"),
  POSTGRES_PORT: z
    .string()
    .regex(/^\d+$/)
    .transform((v) => parseInt(v)).default("5432"),
  POSTGRES_DATABASE: z.string().default("windautomat"),
  POSTGRES_USER: z.string().default("windautomat"),
  POSTGRES_PASSWORD: z.string().optional(),
  POSTGRES_REJECT_UNAUTHORIZED: z
    .string()
    .optional()
    .transform((v) => (v === "false" ? false : true)),
  POSTGRES_DISABLE_SSL: z
    .string()
    .optional()
    .transform((v) => (v === "true" ? true : false)),
  CORS_ORIGIN: z.string().optional(),
  MATRIX_HOMESERVER_URL: z.string().url().optional(),
  MATRIX_ACCESS_TOKEN: z.string().optional(),
  MATRIX_ROOM_ID: z.string().optional()
});



export type ValidConfig = z.infer<typeof configSchema>;

import { z } from "zod";

export const secrets = ["POSTGRES_URI", "MATRIX_ACCESS_TOKEN", "POSTGRES_PASSWORD", "POSTGRES_URI"];

// configSchema.shape.MATRIX_ACCESS_TOKEN, configSchema.shape.POSTGRES_URI

const configSchema = z.object({
  PORT: z
    .string()
    .regex(/^\d+$/)
    .transform((v) => parseInt(v))
    .default("8000"),
  // JWKS_URL: z.string().url(),
  // JWT_AUDIENCE: z.string().optional(),
  POSTGRES_URI: z.string().url().optional(),
  POSTGRES_HOST: z.string().optional(),
  POSTGRES_PORT: z
    .string()
    .regex(/^\d+$/)
    .transform((v) => parseInt(v))
    .default("5432"),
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
  MATRIX_HOMESERVER_URL: z.string().url().optional(),
  MATRIX_ACCESS_TOKEN: z.string().optional(),
  MATRIX_ROOM_ID: z.string().optional(),
  CRON_TIME_CHECK_FOR_UPDATE: z.string().default("0 0 18 * * *"),
  CRON_TIME_PERFORM_UPDATE: z.string().default("0 0 20 * * *"),
  TMUX_SESSIONS_LOG_DIR: z.string().default("/var/windautomat/sessions_log")
});

// export type ValidConfig = z.infer<typeof configSchema>;

export const initialConfigSchema = z.object({
  BITWARDEN_ACCESS_TOKEN: z.string().optional(),
  PORT: z
    .string()
    .regex(/^\d+$/)
    .transform((v) => parseInt(v))
    .default("8000"),
  CORS_ORIGIN: z.string().optional(),
  ENCRYTPED_MASTER_KEY_FILE: z.string().default("./secret.txt"),
  MASTER_KEY: z.string().optional(),
  I_AM_STUPID_AND_I_DONT_WANT_ENCRYPTION_AT_REST_SO_HERE_IS_THE_MASTER_PASWORD: z.string().optional(),
  UNLOCKED: z.boolean().default(false)
});

export type InitialConfig = z.infer<typeof initialConfigSchema>;

export const fullConfigSchema = initialConfigSchema.merge(configSchema);

// .refine(
//   (data) =>
//     data.POSTGRES_URI ||
//     (data.POSTGRES_HOST &&
//       data.POSTGRES_PORT &&
//       data.POSTGRES_DATABASE &&
//       data.POSTGRES_USER &&
//       data.POSTGRES_PASSWORD),
//   "Either POSTGRES_URI must be defined or all POSTGRES variables have to be defined individually"
// );

export type ValidConfig = z.infer<typeof fullConfigSchema>;

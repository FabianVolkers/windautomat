import { z } from "zod";

export const schemaExtensions = {
  semver: z.string().regex(/^v\d+\.\d+\.\d+/),
  fqdn: z
    .string()
    .regex(
      /^(?=.{1,255}$)[0-9A-Za-z](?:(?:[0-9A-Za-z]|-){0,61}[0-9A-Za-z])?(?:\.[0-9A-Za-z](?:(?:[0-9A-Za-z]|-){0,61}[0-9A-Za-z])?)*\.?$/
    )
};

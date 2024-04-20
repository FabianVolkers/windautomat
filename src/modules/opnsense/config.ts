import type { AbstractConfig } from "..";

export type OPNsenseConfig = AbstractConfig & {
    OPNSENSE_URL: string;
    OPNSENSE_API_KEY: string;
    OPNSENSE_API_SECRET: string;
  };
import pino from "pino";

export const logger = pino({
  enabled: !(process.env.LOGGER_SILENT === "true")
});

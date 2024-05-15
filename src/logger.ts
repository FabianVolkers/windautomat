import pino, { type Logger } from "pino";
import pretty from "pino-pretty";
// export const logger = ;

export let logger: Logger;

export function setLogger(environment: "server" | "cli" | "test" = "server") {
  switch (environment) {
    case "cli":
      logger = pino(
        {
          enabled: !(process.env.LOGGER_SILENT === "true"),
          level: process.env.LOG_LEVEL || "info"
        },
        pretty({ sync: true })
      );
      break;
    case "test":
      logger = pino(
        {
          enabled: !(process.env.LOGGER_SILENT === "true"),
          level: process.env.LOG_LEVEL || "info"
        },
        pretty({ sync: true })
      );
      break;

    case "server":
    default:
      logger = pino({
        enabled: !(process.env.LOGGER_SILENT === "true"),
        level: process.env.LOG_LEVEL || "info"
      });
      break;
  }
}

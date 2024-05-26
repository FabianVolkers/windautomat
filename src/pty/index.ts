import { spawn } from "./botchUpPty";
import { logger } from "../logger";

const shell = "bash";

export const getPtyProcess = (startupCmd?: string) => {
  logger.debug(`Starting pty process with ${startupCmd}`);
  return spawn(
    shell,
    [],
    {
      //   name: 'xterm-256color',
      cols: 80,
      rows: 30,
      cwd: process.env.HOME,
      env: process.env,
      encoding: "utf-8"
    },
    startupCmd
  );
};

import { sql } from "../../db/sql";
import type { TmuxSession } from "./tmuxSessions.schema";

export async function getActiveTmuxSessionForMachine(params: { machineId: string }, services = { sql }) {
  const { machineId } = params;
  const { sql } = services;

  const [tmuxSession] = await sql<TmuxSession[]>`
    SELECT
      *
    FROM
      windautomat.tmux_sessions
    WHERE
      machine_id = ${machineId};
  `;

  return tmuxSession;
}

// TODO: add sync tmux sessions function

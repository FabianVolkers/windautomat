import { sql } from "../../db/sql";
import { getMachineForDeployment } from "../machines/machines.logic";
import { getActiveTmuxSessionForMachine } from "../tmuxSessions/tmuxSessions.logic";

export async function scheduleTask(params: { deploymentId: string }, services = { sql }) {
  const { deploymentId } = params;
  const { sql } = services;
  const taskId = crypto.randomUUID();

  const machine = await getMachineForDeployment(deploymentId);

  const tmuxSession = await getActiveTmuxSessionForMachine({ machineId: machine.id });

  await sql`
    INSERT INTO
      windautomat.tasks
    VALUES
      (
        ${taskId},
        "scheduled",
        ${deploymentId},
        ${tmuxSession.id}
      );
  `;
}

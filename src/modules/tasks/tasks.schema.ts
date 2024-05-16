import { z } from "zod";

const taskSchema = z.object({
  id: z.string().uuid(),
  type: z.enum(["checkForUpdate", "performUpdate", "createBackup", "restoreBackup"]),
  status: z.enum(["scheduled", "running", "success", "failed"]),
  deployment_id: z.string().uuid(),
  tmux_session_id: z.string().uuid(),
  scheduled_at: z.date(),
  finished_at: z.date().optional()
});

export type Task = z.infer<typeof taskSchema>;

const notifyPayloadSchema = z.object({
  taskId: z.string().uuid(),
  status: z.enum(["scheduled", "running", "success", "failed"]),
  machineId: z.string().uuid()
});
export type NotifyPayload = z.infer<typeof notifyPayloadSchema>;

import { z } from "zod";

const taskSchema = z.object({
  id: z.string().uuid(),
  command: z.enum(["checkForUpdate", "performUpdate", "createBackup", "restoreBackup"]),
  status: z.enum(["scheduled", "running", "success", "failed"]),
  deployment_id: z.string().uuid(),
  tmux_session_id: z.string().uuid(),
  scheduled_at: z.date(),
  finished_at: z.date().optional()
});

export type Task = z.infer<typeof taskSchema>;

const notifyPayloadSchema = z.object({
  timestamp: z.date(),
  operation: z.enum(["UPDATE", "INSERT", "DELETE"]),
  schema: z.string(),
  table: z.string(),
  data: z.object({
    id: z.string().uuid(),
    status: z.enum(["scheduled", "running", "success", "failed"]),
    machine_id: z.string().uuid()
  })
});
export type NotifyPayload = z.infer<typeof notifyPayloadSchema>;

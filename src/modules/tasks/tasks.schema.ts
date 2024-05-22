import { z } from "zod";

export const taskOptionsSchema = z.object({
  command: z.enum(["checkForUpdate", "performUpdate", "createBackup", "restoreBackup"]),
  deployment_id: z.string().uuid().optional(),
  tmux_session_id: z.string().uuid().optional(),
  application_id: z.string().uuid().optional(),
  operating_system_id: z.string().uuid().optional()
});

export type TaskOptions = z.infer<typeof taskOptionsSchema>;

const taskSchema = z.object({
  id: z.string().uuid(),
  needs_task: z.string().uuid(),
  machine_id: z.string().uuid(),
  options: taskOptionsSchema,
  status: z.enum(["scheduled", "running", "success", "failed"]),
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

import { z } from "zod";

export const taskStatusSchema = z.enum(["scheduled", "running", "success", "failed", "skipped"]);
export type TaskStatus = z.infer<typeof taskStatusSchema>;

export const taskCommandSchema = z.enum(["checkForUpdate", "performUpdate", "createBackup", "restoreBackup"]);
export type TaskCommand = z.infer<typeof taskCommandSchema>;

export const taskOptionsSchema = z.object({
  command: taskCommandSchema,
  tmux_session_id: z.string().uuid().optional(),
  application_id: z.string().uuid().optional(),
  operating_system_id: z.string().uuid().optional()
});

export type TaskOptions = z.infer<typeof taskOptionsSchema>;

const taskSchema = z.object({
  id: z.string().uuid(),
  command: taskCommandSchema,
  needs_task: z.string().uuid(),
  machine_id: z.string().uuid(),
  deployment_id: z.string().uuid(),
  options: taskOptionsSchema,
  status: taskStatusSchema,
  scheduled_at: z.date(),
  finished_at: z.date().optional()
});

export type Task = z.infer<typeof taskSchema>;

const taskScheduleDTOSchema = taskSchema
  .pick({
    command: true,
    deployment_id: true,
    machine_id: true,
    options: true,
    needs_task: true
  })
  .partial({ deployment_id: true, machine_id: true, needs_task: true });

export type TaskScheduleDTO = z.infer<typeof taskScheduleDTOSchema>;

const taskUpdateDTOSchema = taskSchema.partial().required({ id: true });
export type TaskUpdateDTO = z.infer<typeof taskUpdateDTOSchema>;

const notifyPayloadSchema = z.object({
  timestamp: z.date(),
  operation: z.enum(["UPDATE", "INSERT", "DELETE"]),
  schema: z.string(),
  table: z.string(),
  data: z.object({
    id: z.string().uuid(),
    status: taskStatusSchema,
    machine_id: z.string().uuid()
  })
});
export type NotifyPayload = z.infer<typeof notifyPayloadSchema>;

export const taskIdSchema = taskSchema.pick({ id: true });

export type TaskId = z.infer<typeof taskIdSchema>;

import { z } from "zod";

const taskSchema = z.object({
  id: z.string().uuid(),
  status: z.enum(["scheduled", "running", "success", "failed"]),
  deployment_id: z.string().uuid(),
  tmux_session_id: z.string().uuid()
});

export type Task = z.infer<typeof taskSchema>;

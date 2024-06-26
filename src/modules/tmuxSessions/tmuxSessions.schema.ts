import { z } from "zod";

const tmuxSessionSchema = z.object({
  id: z.string().uuid(),
  machine_id: z.string().uuid(),
  active: z.boolean()
});

export type TmuxSession = z.infer<typeof tmuxSessionSchema>;

const tmuxSessionUpdateDTOSchema = tmuxSessionSchema.partial().required({ id: true });
export type TmuxSessionUpdateDTO = z.infer<typeof tmuxSessionUpdateDTOSchema>;

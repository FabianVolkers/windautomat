export async function registerTaskListener(listener?: (value: string) => Promise<void>) {
  const { sql } = await import("../../db/sql");
  const { taskListener } = listener ? { taskListener: listener } : await import("./tasks.listener");

  await sql.listen("tasks", taskListener);
}

export async function registerTaskListener() {
  const { sql } = await import("../../db/sql");
  const { taskListener } = await import("./tasks.listener");

  await sql.listen("tasks", taskListener);
}

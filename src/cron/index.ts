import { CronJob, type CronJobParams } from "cron";

function scheduleCronJob(params: CronJobParams) {
  const job = CronJob.from(params);
  job.start();
}

export async function registerCronJobs() {
  const { cronJobs } = await import("./jobs");
  cronJobs.forEach((job) => {
    scheduleCronJob(job);
  });
}

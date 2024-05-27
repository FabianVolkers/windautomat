import { CronJob, type CronJobParams } from "cron";
import { logger } from "../logger";

function scheduleCronJob(params: CronJobParams) {
  const job = CronJob.from(params);
  job.start();
}

export async function registerCronJobs() {
  logger.info("Registering cron jobs");
  const { cronJobs } = await import("./jobs");
  Object.entries(cronJobs).forEach(([name, job]) => {
    logger.debug(`Registering ${name}`);
    scheduleCronJob(job);
  });
}

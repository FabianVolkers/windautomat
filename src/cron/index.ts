import { CronJob, type CronJobParams } from "cron";
import { logger } from "../logger";

function scheduleCronJob(params: CronJobParams) {
  const job = CronJob.from(params);
  job.start();
}

export async function registerCronJobs(
  jobs?: { [index: string]: (services?: any) => CronJobParams },
  services?: any
) {
  logger.info("Registering cron jobs");
  const { cronJobs } = jobs ? { cronJobs: jobs } : await import("./jobs");
  Object.entries(cronJobs).forEach(([name, job]) => {
    logger.debug(`Registering ${name}`);
    scheduleCronJob(job(services));
  });
}

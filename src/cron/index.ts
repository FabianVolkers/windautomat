import { CronJob, type CronJobParams } from "cron";
import { logger } from "../logger";

export const cronjobs: { [index: string]: CronJob } = {};

function scheduleCronJob(name: string, params: CronJobParams) {
  const job = CronJob.from(params);
  cronjobs[name] = job;
  job.start();
}

export async function registerCronJobs(
  params: { jobs?: { [index: string]: (services?: any) => CronJobParams }; services?: any } = {
    jobs: undefined,
    services: undefined
  }
) {
  const { jobs, services } = params;
  logger.info("Registering cron jobs");
  const { cronJobs } = jobs ? { cronJobs: jobs } : await import("./jobs");
  Object.entries(cronJobs).forEach(([name, job]) => {
    logger.debug(`Registering ${name}`);
    scheduleCronJob(name, job(services));
  });
}

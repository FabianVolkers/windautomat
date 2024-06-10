import { IncomingMessage, ServerResponse } from "http";
import type { JSONRPCRequest, JSONRPCResponse } from "json-rpc-2.0";
import promClient from "prom-client";

import { logger } from "./logger";
import type { Machine } from "./modules/machines/machines.schema";
import type { Deployment } from "./modules/deployments/deployments.schema";

export const register = new promClient.Registry();
register.setDefaultLabels({
  app: "windautomat",
  hostname: process.env.HOST,
  pod_name: process.env.POD_NAME
});

promClient.collectDefaultMetrics({ register });

const httpRequestTimer = new promClient.Histogram({
  name: "http_request_duration_ms",
  help: "Duration of HTTP requests in ms",
  labelNames: ["method", "route", "code"],
  // buckets for response time from 0.1ms to 1s
  buckets: [0.1, 5, 15, 50, 100, 200, 300, 400, 500, 1000]
});

export const writeHttpRequestTimer = (req: Request, res: Response, startTime: number) => {
  logger.debug(`Writing metrics for ${req.method} ${req.url || ""} ${res.status.toString()}`);
  httpRequestTimer
    .labels(req.method || "", req.url || "", res.status.toString())
    .observe(Date.now() - startTime);
};

const jsonRPCRequestTimer = new promClient.Histogram({
  name: "json_rpc_request_duration_ms",
  help: "Duration of JSON RPC requests in ms",
  labelNames: ["method", "result", "error"],
  // buckets for response time from 0.1ms to 1s
  buckets: [0.1, 5, 15, 50, 100, 200, 300, 400, 500, 1000]
});

export const writeJsonRPCRequestTimer = (
  req: JSONRPCRequest,
  res: JSONRPCResponse | null,
  startTime: number
) => {
  const result = res?.result ? "SUCCESS" : "FAIL";
  const errorCode = res?.error?.code ? String(res.error.code) : undefined;
  logger.debug(`Writing metrics for ${req.method} ${result} ${errorCode || ""}`);
  jsonRPCRequestTimer.labels(req.method, result, errorCode || "").observe(Date.now() - startTime);
};

const updatesAvailableGauge = new promClient.Gauge({
  name: "updates_available",
  help: "Count of available updates",
  labelNames: ["machine", "deployment"]
});

export const writeUpdatesAvailableGauge = (
  labels: { machine?: Machine; deployment?: Deployment },
  amount: number
) => {
  const { machine, deployment } = labels;

  const metricLabels = { machine: machine?.id, deployment: deployment?.id };

  logger.debug(`Setting update available gauge to ${amount} with labels ${metricLabels}`);
  updatesAvailableGauge.labels(metricLabels).set(amount);
};

const updatesPerformedCounter = new promClient.Counter({
  name: "updates_performed",
  help: "Count of performed updates",
  labelNames: ["machine", "deployment", "status"]
});

export const writeUpdatesPerformedCounter = (
  labels: { machine: Machine; deployment: Deployment; status: string },
  amount: number = 1
) => {
  const { machine, deployment, status } = labels;
  logger.debug(
    `Incrementing update performed counter by ${amount} for machine ${machine.id} with deployment ${deployment.id} and status ${status}`
  );
  updatesPerformedCounter.labels(machine.id, deployment.id, status).inc(amount);
};

const registerMetrics: promClient.Metric[] = [
  httpRequestTimer,
  jsonRPCRequestTimer,
  updatesAvailableGauge,
  updatesPerformedCounter
];

for (const metric of registerMetrics) {
  register.registerMetric(metric);
}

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

export const writeHttpRequestTimer = (
  req: IncomingMessage,
  res: ServerResponse<IncomingMessage>,
  startTime: number
) => {
  logger.debug(`Writing metrics for ${req.method} ${req.url || ""} ${res.statusCode.toString()}`);
  httpRequestTimer
    .labels(req.method || "", req.url || "", res.statusCode.toString())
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

const updateAvailableGauge = new promClient.Gauge({
  name: "update_available",
  help: "Count of available updates",
  labelNames: ["machine", "deployment"]
});

export const writeUpdateAvailableGauge = (machine: Machine, deployment: Deployment, amount: number) => {
  logger.debug(
    `Setting update available gauge to ${amount} for machine ${machine.id} with deployment ${deployment.id}`
  );
  updateAvailableGauge.labels(machine.id, deployment.id).set(amount);
};

const updatePerformedCounter = new promClient.Counter({
  name: "updates_performed",
  help: "Count of performed updates",
  labelNames: ["machine", "deployment", "status"]
});

export const writeUpdatePerformedCounter = (
  labels: { machine: Machine; deployment: Deployment; status: string },
  amount: number = 1
) => {
  logger.debug(
    `Incrementing update performed counter by ${amount} for machine ${labels.machine.id} with deployment ${labels.deployment.id} and status ${labels.status}`
  );
  updatePerformedCounter.inc(
    { machine: labels.machine.id, deployment: labels.deployment.id, status: labels.status },
    amount
  );
};

const registerMetrics: promClient.Metric[] = [
  httpRequestTimer,
  jsonRPCRequestTimer,
  updateAvailableGauge,
  updatePerformedCounter
];

for (const metric of registerMetrics) {
  register.registerMetric(metric);
}

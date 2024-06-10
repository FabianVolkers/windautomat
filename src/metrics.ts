import { IncomingMessage, ServerResponse } from "http";
import type { JSONRPCRequest, JSONRPCResponse } from "json-rpc-2.0";
import promClient from "prom-client";

import { logger } from "./logger";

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

const jsonRPCRequestTimer = new promClient.Histogram({
  name: "json_rpc_request_duration_ms",
  help: "Duration of JSON RPC requests in ms",
  labelNames: ["method", "result", "error"],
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

const registerMetrics: promClient.Metric[] = [httpRequestTimer, jsonRPCRequestTimer];

for (const metric of registerMetrics) {
  register.registerMetric(metric);
}

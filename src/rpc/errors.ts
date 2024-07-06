import { type JSONRPCServerMiddleware, createJSONRPCErrorResponse } from "json-rpc-2.0";
import type { IServerParams, UnlockServerParams } from "./";
import { logger } from "../logger";
import { ZodError } from "zod";

export const exceptionMiddleware: JSONRPCServerMiddleware<UnlockServerParams | IServerParams> = async (
  next,
  request,
  serverParams
) => {
  try {
    return await next(request, serverParams);
  } catch (error: any) {
    if (error instanceof ZodError) {
      const mainIssue = error.issues[0];
      return createJSONRPCErrorResponse(request.id || "", 400, mainIssue.message);
    }
    logger.error(error);
    logger.info(error.code);
    if (error.code >= 400 && error.code < 500) {
      logger.info(error);
      return createJSONRPCErrorResponse(request.id || "", error.code, error.message);
    } else {
      return createJSONRPCErrorResponse(request.id || "", 500, "Internal Server Error");
    }
  }
};

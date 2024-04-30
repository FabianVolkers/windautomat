import { json, send } from "@giesf/micro-slim";
import type { JSONRPCRequest } from "json-rpc-2.0";

import type { RequestHandler } from "..";

import { cryptr } from "../../cryptr";
import { handleRequest } from "../../rpc";

export const unlockJsonRpcHandler = async (req: Request) => {

    const services = {cryptr};

    const jsonRPCRequest = (await req.json()) as JSONRPCRequest;
    const jsonRPCResponse = await handleRequest(jsonRPCRequest, {services})

    return jsonRPCResponse
}
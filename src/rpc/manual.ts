import type { JSONRPCRequest } from "json-rpc-2.0";
import { server, type IServerParams } from ".";
import { sql } from "../db/sql";
import { loadConfig } from "../helpers";
import { cryptr } from "../cryptr";
import { modules } from "../modules";

export const invokeManually = async (
    jsonRPCRequest: JSONRPCRequest,
    subjectId: string,
    injectedServices?: Partial<IServerParams["services"]>,
    injectedModules?: Partial<IServerParams["modules"]>
  ) => {
    const user: IServerParams["user"] = { subjectId, role: "USER" };
    // const services = { ...{ sql, makeId, writeJsonRPCRequestTimer }, ...injectedServices }
    const services = { ...{ sql, loadConfig, cryptr }, ...injectedServices };
  
    try {
      const jsonRPCResponse = await server.receive(jsonRPCRequest, {
        user,
        services,
        modules: { ...modules, ...injectedModules }
      });
      if (jsonRPCResponse) {
        if (jsonRPCResponse.error) throw jsonRPCResponse.error;
  
        return jsonRPCResponse.result;
      }
      return true;
    } catch (err: any) {
      console.error(err);
    }
  };
import type { IServerParams } from "../../rpc"

async function getServices(params: {}, serverParams: IServerParams) {
    return ["opnsense"]
}

export const serviceMethods = {
    getServices: getServices
}
import type { Instance } from "../../modules/service.schema";
import type { IServerParams } from "../../rpc";
async function getInstance(params: {id: string}, serverParams: IServerParams){
    const { sql } = serverParams.services;

  const [instance] = await sql<Instance[]>`
    SELECT * FROM instances WHERE serivces.id = ${params.id};
  `;

  return instance
}


  export const instanceMethods = {
    getInstance,
  }


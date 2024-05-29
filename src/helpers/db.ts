import { sql } from "../db/sql";

export const sqlQueryParams = (params?: { [index: string]: string | number | boolean | any }) =>
  params ? Object.entries(params).map(([k, v]) => ({ key: k, value: v })) : [];

const sqlJoin = (arr: { key: string; value: string | number | boolean }[], joiner: "AND" | "OR") =>
  arr.reduce(
    (acc, x, i) => sql`
      ${acc} ${i ? sql`${joiner}` : sql``} (
        ${sql(x.key)} = ${x.value}
      )
    `,
    sql``
  );

export const sqlAnd = (arr: { key: string; value: string | number | boolean }[]) => sqlJoin(arr, "AND");

export const sqlOr = (arr: { key: string; value: string | number | boolean }[]) => sqlJoin(arr, "OR");

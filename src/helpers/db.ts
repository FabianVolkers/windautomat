import { sql } from "../db/sql";

export const sqlQueryParams = (params?: { [index: string]: string | number | boolean | any }) =>
  params ? Object.entries(params).map(([k, v]) => ({ key: k, value: v })) : [];

export const sqlAnd = (queryParams: { key: string; value: string | number | boolean }[]) =>
  queryParams.reduce(
    (queryString, queryParam, i) => sql`
      ${queryString} ${i ? sql`AND` : sql``} (
        ${sql(queryParam.key)} = ${queryParam.value}
      )
    `,
    sql``
  );

export const sqlOr = (queryParams: { key: string; value: string | number | boolean }[]) =>
  queryParams.reduce(
    (queryString, queryParam, i) => sql`
      ${queryString} ${i ? sql`OR` : sql``} (
        ${sql(queryParam.key)} = ${queryParam.value}
      )
    `,
    sql``
  );

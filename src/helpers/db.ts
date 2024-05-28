import { sql } from "../db/sql";

export const sqlQueryParams = (params?: { [index: string]: string | number | boolean }) =>
  params ? Object.entries(params).map(([k, v]) => ({ key: k, value: v })) : [];

export const sqlAnd = (arr: { key: string; value: string | number | boolean }[]) =>
  arr.reduce(
    (acc, x, i) => sql`
      ${acc} ${i ? sql`AND` : sql``} (
        ${sql(x.key)} = ${x.value}
      )
    `,
    sql``
  );

export const sqlOr = (arr: { key: string; value: string | number | boolean }[]) =>
  arr.reduce(
    (acc, x, i) => sql`
      ${acc} ${i ? sql`OR` : sql``} (
        ${sql(x.key)} = ${x.value}
      )
    `,
    sql``
  );

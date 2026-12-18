import postgres from 'postgres';

// Reuse one client across hot reloads in dev so each reload doesn't open a new pool.
const globalForSql = globalThis as unknown as {
  sql?: ReturnType<typeof postgres>;
};

export const sql =
  globalForSql.sql ??
  postgres(process.env.POSTGRES_URL!, { ssl: 'require', max: 10 });

if (process.env.NODE_ENV !== 'production') globalForSql.sql = sql;

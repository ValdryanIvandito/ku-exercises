import "dotenv/config";
import { Pool, type QueryResultRow } from "pg";

const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  throw new Error("Configuration in .env doesn't exist");
}

// A single Pool is shared across all requests.
export const pool = new Pool({
  connectionString,
  ssl: { rejectUnauthorized: false },
});

// Raw query helper: ALWAYS pass values through parameters ($1, $2, ...),
// never interpolate user input directly into the SQL string.
export const query = <T extends QueryResultRow = QueryResultRow>(
  text: string,
  params: unknown[] = [],
) => pool.query<T>(text, params);

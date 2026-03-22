/**
 * @basiraui/sqlite — SQLite Integration
 *
 * Optional add-on for embedded SQLite database support.
 * Install: basiraui add @basiraui/sqlite
 */

export interface Database {
  /** Execute a SQL statement (INSERT, UPDATE, DELETE, CREATE). */
  execute(sql: string, params?: unknown[]): Promise<{ changes: number; lastInsertRowId: number }>;

  /** Query rows and return an array of objects. */
  select<T = Record<string, unknown>>(sql: string, params?: unknown[]): Promise<T[]>;

  /** Query a single row. Returns undefined if no match. */
  get<T = Record<string, unknown>>(sql: string, params?: unknown[]): Promise<T | undefined>;

  /** Execute multiple statements in a transaction. */
  transaction<R>(fn: (tx: Database) => Promise<R>): Promise<R>;

  /** Close the database connection. */
  close(): Promise<void>;
}

/** Open (or create) a SQLite database. */
export function open(path: string): Promise<Database>;

/** Open an in-memory database. */
export function openMemory(): Promise<Database>;

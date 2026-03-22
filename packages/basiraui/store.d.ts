/**
 * basiraui/store — Persistent Key-Value Storage
 */

export interface StoreOptions {
  /** Name of the store file. Default: "store" */
  name?: string;
  /** Directory to store the data. Default: app data dir. */
  directory?: string;
}

export interface Store {
  /** Get a value by key. Returns undefined if not found. */
  get<T = unknown>(key: string): Promise<T | undefined>;

  /** Set a key-value pair. */
  set<T = unknown>(key: string, value: T): Promise<void>;

  /** Delete a key. */
  delete(key: string): Promise<boolean>;

  /** Check if a key exists. */
  has(key: string): Promise<boolean>;

  /** Get all keys. */
  keys(): Promise<string[]>;

  /** Get all entries. */
  entries<T = unknown>(): Promise<[string, T][]>;

  /** Clear all data. */
  clear(): Promise<void>;

  /** Persist to disk (auto-persisted on set/delete, but can be called manually). */
  save(): Promise<void>;

  /** Listen for changes to a specific key. */
  onChange<T = unknown>(
    key: string,
    callback: (newValue: T | undefined, oldValue: T | undefined) => void,
  ): () => void;
}

/** Create or open a persistent key-value store. */
export function createStore(options?: StoreOptions): Promise<Store>;

/**
 * basiraui/http — HTTP Client
 */

export type HttpMethod = "GET" | "POST" | "PUT" | "PATCH" | "DELETE" | "HEAD" | "OPTIONS";

export interface HttpRequestOptions {
  method?: HttpMethod;
  headers?: Record<string, string>;
  body?: string | Record<string, unknown> | Uint8Array;
  /** Timeout in milliseconds. Default: 30_000 */
  timeout?: number;
  /** Follow redirects. Default: true */
  followRedirects?: boolean;
  /** Response type hint. Default: "json" */
  responseType?: "json" | "text" | "binary";
}

export interface HttpResponse<T = unknown> {
  status: number;
  statusText: string;
  headers: Record<string, string>;
  data: T;
  ok: boolean;
}

/** Perform an HTTP request. */
export function fetch<T = unknown>(url: string, options?: HttpRequestOptions): Promise<HttpResponse<T>>;

/** Shorthand for GET requests. */
export function get<T = unknown>(url: string, options?: Omit<HttpRequestOptions, "method">): Promise<HttpResponse<T>>;

/** Shorthand for POST requests. */
export function post<T = unknown>(url: string, body?: HttpRequestOptions["body"], options?: Omit<HttpRequestOptions, "method" | "body">): Promise<HttpResponse<T>>;

/** Shorthand for PUT requests. */
export function put<T = unknown>(url: string, body?: HttpRequestOptions["body"], options?: Omit<HttpRequestOptions, "method" | "body">): Promise<HttpResponse<T>>;

/** Shorthand for DELETE requests. */
export function del<T = unknown>(url: string, options?: Omit<HttpRequestOptions, "method">): Promise<HttpResponse<T>>;

/**
 * Download a file with progress tracking.
 */
export function download(
  url: string,
  destPath: string,
  onProgress?: (downloaded: number, total: number | null) => void,
): Promise<void>;

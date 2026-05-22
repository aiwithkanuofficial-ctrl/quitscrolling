const BASE_URL = `https://${process.env['EXPO_PUBLIC_DOMAIN']}/api`;

const DEFAULT_TIMEOUT_MS = 8_000;
const DEFAULT_MAX_RETRIES = 3;
const RETRY_ON_STATUS = [429, 503, 504];

interface RequestOptions extends RequestInit {
  timeoutMs?: number;
  maxRetries?: number;
}

async function withRetry<T>(fn: () => Promise<Response>, opts: RequestOptions = {}): Promise<T> {
  const { maxRetries = DEFAULT_MAX_RETRIES, timeoutMs = DEFAULT_TIMEOUT_MS } = opts;
  let lastError: Error = new Error('Request failed');

  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    if (attempt > 0) {
      const delay = Math.min(500 * Math.pow(2, attempt - 1), 4_000);
      await new Promise<void>((r) => setTimeout(r, delay));
    }

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);

    try {
      const res = await fn();
      clearTimeout(timer);

      if (!res.ok) {
        if (RETRY_ON_STATUS.includes(res.status) && attempt < maxRetries) {
          lastError = new Error(`HTTP ${res.status}`);
          continue;
        }
        const body = await res.json().catch(() => ({ error: res.statusText }));
        throw Object.assign(new Error(body?.error ?? `HTTP ${res.status}`), { status: res.status });
      }

      return res.json() as Promise<T>;
    } catch (err: any) {
      clearTimeout(timer);
      if (err.name === 'AbortError') {
        lastError = new Error(`Request timed out after ${timeoutMs}ms`);
      } else if (err.status) {
        throw err;
      } else {
        lastError = err;
      }
      if (attempt === maxRetries) throw lastError;
    }
  }

  throw lastError;
}

function authHeaders(): HeadersInit {
  return { 'Content-Type': 'application/json' };
}

export const apiClient = {
  get: <T>(path: string, opts?: RequestOptions) =>
    withRetry<T>(() => fetch(`${BASE_URL}${path}`, { headers: authHeaders(), signal: new AbortController().signal, ...opts }), opts),

  post: <T>(path: string, body: unknown, opts?: RequestOptions) =>
    withRetry<T>(() => fetch(`${BASE_URL}${path}`, { method: 'POST', headers: authHeaders(), body: JSON.stringify(body), ...opts }), opts),

  patch: <T>(path: string, body: unknown, opts?: RequestOptions) =>
    withRetry<T>(() => fetch(`${BASE_URL}${path}`, { method: 'PATCH', headers: authHeaders(), body: JSON.stringify(body), ...opts }), opts),

  delete: <T>(path: string, opts?: RequestOptions) =>
    withRetry<T>(() => fetch(`${BASE_URL}${path}`, { method: 'DELETE', headers: authHeaders(), ...opts }), opts),
};

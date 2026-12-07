// In-memory TTL cache with in-flight de-duplication.
// Fine for one server process. On serverless, swap for Redis / Vercel KV / Upstash.
type Entry = { v: unknown; exp: number };
const store = new Map<string, Entry>();
const inflight = new Map<string, Promise<unknown>>();

export async function cached<T>(key: string, ttlMs: number, fn: () => Promise<T>): Promise<T> {
  const hit = store.get(key);
  if (hit && hit.exp > Date.now()) return hit.v as T;
  const running = inflight.get(key);
  if (running) return running as Promise<T>;
  const p = fn()
    .then((v) => {
      store.set(key, { v, exp: Date.now() + ttlMs });
      return v;
    })
    .finally(() => inflight.delete(key));
  inflight.set(key, p);
  return p;
}

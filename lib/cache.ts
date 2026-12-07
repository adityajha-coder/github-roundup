// In-memory TTL cache with in-flight de-duplication and bounded size.
// Fine for one server process. On serverless, swap for Redis / Vercel KV / Upstash.
type Entry = { v: unknown; exp: number };
const MAX_ENTRIES = 500;
const store = new Map<string, Entry>();
const inflight = new Map<string, Promise<unknown>>();

function setEntry(key: string, value: unknown, ttlMs: number) {
  const now = Date.now();
  if (store.size >= MAX_ENTRIES && !store.has(key)) {
    for (const [k, entry] of store) {
      if (entry.exp <= now) store.delete(k);
    }
    while (store.size >= MAX_ENTRIES) {
      const oldest = store.keys().next().value;
      if (oldest === undefined) break;
      store.delete(oldest);
    }
  }
  store.set(key, { v: value, exp: now + ttlMs });
}

export async function cached<T>(key: string, ttlMs: number, fn: () => Promise<T>): Promise<T> {
  const hit = store.get(key);
  if (hit) {
    if (hit.exp > Date.now()) return hit.v as T;
    store.delete(key);
  }
  const running = inflight.get(key);
  if (running) return running as Promise<T>;
  const p = fn()
    .then((v) => {
      setEntry(key, v, ttlMs);
      return v;
    })
    .finally(() => inflight.delete(key));
  inflight.set(key, p);
  return p;
}

import { useCallback, useEffect, useRef, useState } from 'react';

// Minimal shared data hook (deliberately no react-query dependency for
// this app's size): in-memory cache + in-flight dedupe keyed by `key`,
// so e.g. Dashboard, StudentManagement and Attendance share ONE
// GET /api/students per session instead of three full-table fetches.
// Mutations call invalidate(key) (or refetch()) after they succeed.
const cache = new Map<string, unknown>();
const inflight = new Map<string, Promise<unknown>>();

export function invalidate(key: string) {
  cache.delete(key);
}

export interface Resource<T> {
  data: T | null;
  loading: boolean;
  error: Error | null;
  refetch: () => void;
}

export function useResource<T>(key: string, fetcher: () => Promise<T>): Resource<T> {
  const [data, setData] = useState<T | null>(() => (cache.has(key) ? (cache.get(key) as T) : null));
  const [loading, setLoading] = useState(() => !cache.has(key));
  const [error, setError] = useState<Error | null>(null);
  const [tick, setTick] = useState(0);

  const fetcherRef = useRef(fetcher);
  useEffect(() => {
    fetcherRef.current = fetcher;
  });

  useEffect(() => {
    let cancelled = false;
    const run = async () => {
      // Cache hit on mount: useState initializer already seeded data/loading.
      if (cache.has(key) && tick === 0) return;
      let promise = inflight.get(key) as Promise<T> | undefined;
      if (!promise) {
        promise = fetcherRef.current().then((d) => {
          cache.set(key, d);
          inflight.delete(key);
          return d;
        });
        inflight.set(key, promise);
      }
      try {
        const d = await promise;
        if (!cancelled) {
          setData(d);
          setError(null);
          setLoading(false);
        }
      } catch (e) {
        inflight.delete(key);
        if (!cancelled) {
          setError(e instanceof Error ? e : new Error(String(e)));
          setLoading(false);
        }
      }
    };
    void run();
    return () => {
      cancelled = true;
    };
  }, [key, tick]);

  const refetch = useCallback(() => {
    cache.delete(key);
    setLoading(true);
    setTick((t) => t + 1);
  }, [key]);

  return { data, loading, error, refetch };
}

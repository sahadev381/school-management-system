import supabase from './supabase';

// Single typed fetch helper for all /api/* calls.
// - Attaches the Supabase session token when signed in (public endpoints
//   such as GET /api/website and POST /api/admissions work without one).
// - Throws on any non-2xx response with the server's error message, so
//   callers can never mistake an HTTP failure for success.
export async function apiFetch<T>(path: string, init: RequestInit = {}): Promise<T> {
  let token: string | undefined;
  try {
    const { data } = await supabase.auth.getSession();
    token = data.session?.access_token;
  } catch {
    token = undefined;
  }

  const res = await fetch(path, {
    ...init,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(init.headers || {}),
    },
  });

  if (!res.ok) {
    let message = `Request failed (${res.status})`;
    try {
      const body = await res.json();
      if (body?.error) message = body.error;
    } catch {
      // non-JSON error body — keep the status-based message
    }
    throw new Error(message);
  }

  return (await res.json()) as T;
}

export const apiGet = <T>(path: string) => apiFetch<T>(path);
export const apiPost = <T>(path: string, body: unknown) =>
  apiFetch<T>(path, { method: 'POST', body: JSON.stringify(body) });
export const apiDelete = <T>(path: string, body: unknown) =>
  apiFetch<T>(path, { method: 'DELETE', body: JSON.stringify(body) });

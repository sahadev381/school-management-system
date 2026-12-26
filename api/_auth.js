import supabase from './db-client.js';

// Shared helpers for all API handlers: CORS, JWT auth, field allowlisting,
// and error responses that don't leak raw Postgres/PostgREST messages.
export function setCors(req, res) {
  const allowed = (process.env.ALLOWED_ORIGINS || '')
    .split(',').map((s) => s.trim()).filter(Boolean);
  const origin = req.headers?.origin;
  res.setHeader('Access-Control-Allow-Origin', allowed.length ? (allowed.includes(origin) ? origin : allowed[0]) : '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, DELETE, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  if (req.method === 'OPTIONS') { res.status(204).end(); return true; }
  return false;
}

// Returns the authenticated Supabase user, or null after sending a 401.
export async function requireAuth(req, res) {
  const header = req.headers?.authorization || '';
  const token = header.startsWith('Bearer ') ? header.slice(7) : null;
  if (!token) {
    res.status(401).json({ error: 'Authentication required' });
    return null;
  }
  const { data, error } = await supabase.auth.getUser(token);
  if (error || !data?.user) {
    res.status(401).json({ error: 'Invalid or expired token' });
    return null;
  }
  return data.user;
}

// Mass-assignment guard: keep only allowlisted fields from a request body.
export function pick(body, fields) {
  if (!body || typeof body !== 'object' || Array.isArray(body)) return {};
  const out = {};
  for (const f of fields) if (f in body) out[f] = body[f];
  return out;
}

// Optional ?limit&offset paging for list endpoints. Returns null when
// neither param is present, preserving the legacy full-list behaviour
// existing pages depend on; when present, limit clamps to 1..500.
export function parsePaging(req) {
  const q = req.query || {};
  if (q.limit === undefined && q.offset === undefined) return null;
  let limit = parseInt(q.limit, 10);
  if (!Number.isFinite(limit)) limit = 100;
  limit = Math.min(500, Math.max(1, limit));
  let offset = parseInt(q.offset, 10);
  if (!Number.isFinite(offset) || offset < 0) offset = 0;
  return { from: offset, to: offset + limit - 1 };
}

export function badRequest(res, message) {
  return res.status(400).json({ error: message });
}

export function handleError(res, err) {
  console.error('API Error:', err);
  const status = err?.status || 500;
  // 4xx messages are ours (safe to show); 5xx may contain raw DB details.
  return res.status(status).json({ error: status < 500 ? err.message : 'Internal server error' });
}

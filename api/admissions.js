import supabase from './db-client.js';
import { setCors, requireAuth, pick, parsePaging, badRequest, handleError } from './_auth.js';

const FIELDS = ['applicant_name', 'grade_applying', 'guardian_name', 'phone', 'email', 'address', 'stage', 'submitted_date', 'notes'];

export default async function handler(req, res) {
  if (setCors(req, res)) return;
  try {
    if (req.method === 'GET') {
      // Reading applications (PII) requires a signed-in staff account.
      if (!(await requireAuth(req, res))) return;
      let query = supabase.from('admissions').select('*').order('id', { ascending: true });
      const paging = parsePaging(req);
      if (paging) query = query.range(paging.from, paging.to);
      const { data, error } = await query;
      if (error) throw error;
      return res.status(200).json(data || []);
    }
    if (req.method === 'POST') {
      // Public admission form on /website — no auth, but fields are allowlisted
      // (client-supplied id/stage overrides are stripped server-side below).
      const admData = pick(req.body, FIELDS);
      if (!admData.applicant_name) return badRequest(res, 'applicant_name is required');
      admData.stage = 'Applied';
      const { data, error } = await supabase.from('admissions').insert(admData).select().single();
      if (error) throw error;
      return res.status(201).json(data);
    }
    return res.status(405).json({ error: 'Method not allowed' });
  } catch (err) {
    return handleError(res, err);
  }
}

import supabase from './db-client.js';
import { setCors, requireAuth, pick, parsePaging, badRequest, handleError } from './_auth.js';

const FIELDS = ['date', 'student_id', 'status', 'remark', 'period'];
const STATUSES = ['present', 'absent', 'late', 'leave'];

export default async function handler(req, res) {
  if (setCors(req, res)) return;
  if (!(await requireAuth(req, res))) return;
  try {
    if (req.method === 'GET') {
      const { date, class_name } = req.query || {};
      let query = supabase.from('attendance').select('*');
      if (date) query = query.eq('date', date);
      if (class_name) {
        // attendance has no class column — resolve via students (student_id holds students.id).
        const { data: studs, error: sErr } = await supabase.from('students').select('id').eq('class_name', class_name);
        if (sErr) throw sErr;
        const ids = (studs || []).map((s) => s.id);
        if (!ids.length) return res.status(200).json([]);
        query = query.in('student_id', ids);
      }
      const paging = parsePaging(req);
      if (paging) query = query.range(paging.from, paging.to);
      const { data, error } = await query;
      if (error) throw error;
      return res.status(200).json(data || []);
    }
    if (req.method === 'POST') {
      const records = req.body?.records;
      if (!Array.isArray(records) || !records.length) return badRequest(res, 'records must be a non-empty array');
      const cleaned = records.map((r) => pick(r, FIELDS));
      for (const r of cleaned) {
        if (!r.date || !r.student_id) return badRequest(res, 'each record needs date and student_id');
        if (r.status && !STATUSES.includes(r.status)) return badRequest(res, `invalid status: ${r.status}`);
      }
      const { data, error } = await supabase.from('attendance').insert(cleaned).select();
      if (error) throw error;
      return res.status(201).json(data);
    }
    return res.status(405).json({ error: 'Method not allowed' });
  } catch (err) {
    return handleError(res, err);
  }
}

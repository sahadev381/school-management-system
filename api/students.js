import supabase from './db-client.js';
import { setCors, requireAuth, pick, parsePaging, badRequest, handleError } from './_auth.js';

const FIELDS = ['student_id', 'name', 'class_name', 'section', 'roll_no', 'guardian', 'phone', 'blood_group', 'status', 'address', 'attendance_rate', 'admitted_date', 'avatar_color'];

export default async function handler(req, res) {
  if (setCors(req, res)) return;
  if (!(await requireAuth(req, res))) return;
  try {
    if (req.method === 'GET') {
      let query = supabase.from('students').select('*').order('id', { ascending: true });
      const paging = parsePaging(req);
      if (paging) query = query.range(paging.from, paging.to);
      const { data, error } = await query;
      if (error) throw error;
      return res.status(200).json(data || []);
    }
    if (req.method === 'POST') {
      const studentData = pick(req.body, FIELDS);
      if (!studentData.name) return badRequest(res, 'name is required');
      const { data, error } = await supabase.from('students').insert(studentData).select().single();
      if (error) throw error;
      return res.status(201).json(data);
    }
    if (req.method === 'DELETE') {
      const { id } = req.body || {};
      if (id === undefined || id === null || id === '') return badRequest(res, 'id is required');
      const { error } = await supabase.from('students').delete().eq('id', id);
      if (error) throw error;
      return res.status(200).json({ ok: true });
    }
    return res.status(405).json({ error: 'Method not allowed' });
  } catch (err) {
    return handleError(res, err);
  }
}

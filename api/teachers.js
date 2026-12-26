import supabase from './db-client.js';
import { setCors, requireAuth, pick, parsePaging, badRequest, handleError } from './_auth.js';

const FIELDS = ['teacher_id', 'name', 'subject', 'phone', 'email', 'qualification', 'classes', 'status'];

export default async function handler(req, res) {
  if (setCors(req, res)) return;
  if (!(await requireAuth(req, res))) return;
  try {
    if (req.method === 'GET') {
      let query = supabase.from('teachers').select('*').order('id', { ascending: true });
      const paging = parsePaging(req);
      if (paging) query = query.range(paging.from, paging.to);
      const { data, error } = await query;
      if (error) throw error;
      return res.status(200).json(data || []);
    }
    if (req.method === 'POST') {
      const teacherData = pick(req.body, FIELDS);
      if (!teacherData.name) return badRequest(res, 'name is required');
      const { data, error } = await supabase.from('teachers').insert(teacherData).select().single();
      if (error) throw error;
      return res.status(201).json(data);
    }
    return res.status(405).json({ error: 'Method not allowed' });
  } catch (err) {
    return handleError(res, err);
  }
}

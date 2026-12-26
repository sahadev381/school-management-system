import supabase from './db-client.js';
import { setCors, requireAuth, pick, parsePaging, badRequest, handleError } from './_auth.js';

const FIELDS = ['student_id', 'student_name', 'class_name', 'bill_no', 'month', 'total_amount', 'paid_amount', 'status', 'due_date', 'scholarship_discount'];

export default async function handler(req, res) {
  if (setCors(req, res)) return;
  if (!(await requireAuth(req, res))) return;
  try {
    if (req.method === 'GET') {
      let query = supabase.from('fees').select('*').order('id', { ascending: true });
      const paging = parsePaging(req);
      if (paging) query = query.range(paging.from, paging.to);
      const { data, error } = await query;
      if (error) throw error;
      return res.status(200).json(data || []);
    }
    if (req.method === 'POST') {
      const feeData = pick(req.body, FIELDS);
      if (!feeData.student_id) return badRequest(res, 'student_id is required');
      if (feeData.total_amount === undefined || Number(feeData.total_amount) < 0) return badRequest(res, 'total_amount must be >= 0');
      const { data, error } = await supabase.from('fees').insert(feeData).select().single();
      if (error) throw error;
      return res.status(201).json(data);
    }
    return res.status(405).json({ error: 'Method not allowed' });
  } catch (err) {
    return handleError(res, err);
  }
}

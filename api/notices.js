import supabase from './db-client.js';
import { setCors, requireAuth, pick, badRequest, handleError } from './_auth.js';

const FIELDS = ['title', 'category', 'content', 'target_audience', 'publish_date', 'priority'];

export default async function handler(req, res) {
  if (setCors(req, res)) return;
  if (!(await requireAuth(req, res))) return;
  try {
    if (req.method === 'GET') {
      const { data, error } = await supabase.from('notices').select('*').order('id', { ascending: false });
      if (error) throw error;
      return res.status(200).json(data || []);
    }
    if (req.method === 'POST') {
      const noticeData = pick(req.body, FIELDS);
      if (!noticeData.title) return badRequest(res, 'title is required');
      const { data, error } = await supabase.from('notices').insert(noticeData).select().single();
      if (error) throw error;
      return res.status(201).json(data);
    }
    return res.status(405).json({ error: 'Method not allowed' });
  } catch (err) {
    return handleError(res, err);
  }
}

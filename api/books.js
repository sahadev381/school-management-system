import supabase from './db-client.js';
import { setCors, requireAuth, pick, parsePaging, badRequest, handleError } from './_auth.js';

const FIELDS = ['book_code', 'title', 'author', 'category', 'total_copies', 'available_copies'];

export default async function handler(req, res) {
  if (setCors(req, res)) return;
  if (!(await requireAuth(req, res))) return;
  try {
    if (req.method === 'GET') {
      let query = supabase.from('books').select('*').order('id', { ascending: true });
      const paging = parsePaging(req);
      if (paging) query = query.range(paging.from, paging.to);
      const { data, error } = await query;
      if (error) throw error;
      return res.status(200).json(data || []);
    }
    if (req.method === 'POST') {
      const bookData = pick(req.body, FIELDS);
      if (!bookData.title) return badRequest(res, 'title is required');
      const { data, error } = await supabase.from('books').insert(bookData).select().single();
      if (error) throw error;
      return res.status(201).json(data);
    }
    return res.status(405).json({ error: 'Method not allowed' });
  } catch (err) {
    return handleError(res, err);
  }
}

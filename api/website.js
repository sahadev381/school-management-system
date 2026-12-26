import supabase from './db-client.js';
import { setCors, requireAuth, pick, handleError } from './_auth.js';

const FIELDS = ['school_name', 'tagline', 'primary_color', 'hero_title', 'hero_subtitle', 'hero_bg_image', 'principal_name', 'principal_message', 'principal_photo', 'features', 'gallery', 'contact_phone', 'contact_email', 'address', 'announcement_banner', 'show_admission_cta'];

export default async function handler(req, res) {
  if (setCors(req, res)) return;
  try {
    if (req.method === 'GET') {
      // Public website config — intentionally unauthenticated.
      const { data, error } = await supabase.from('website_config').select('*').limit(1).single();
      if (error && error.code !== 'PGRST116') throw error;
      return res.status(200).json(data || {});
    }
    if (req.method === 'POST') {
      if (!(await requireAuth(req, res))) return;
      // id forced AFTER the spread so clients cannot target arbitrary rows.
      const configData = { ...pick(req.body, FIELDS), id: 1 };
      const { data, error } = await supabase.from('website_config').upsert(configData).select().single();
      if (error) throw error;
      return res.status(200).json(data);
    }
    return res.status(405).json({ error: 'Method not allowed' });
  } catch (err) {
    return handleError(res, err);
  }
}

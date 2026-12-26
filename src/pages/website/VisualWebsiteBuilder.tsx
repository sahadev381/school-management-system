import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Layout, Save, CheckCircle, Eye, RefreshCw, Database, Palette, Image as ImageIcon } from 'lucide-react';
import { WebsiteConfig } from '../../types';

export const VisualWebsiteBuilder: React.FC = () => {
  const navigate = useNavigate();
  const [config, setConfig] = useState<WebsiteConfig>({
    school_name: 'नेपाल स्मार्ट एकेडेमी',
    tagline: 'Nepal Digital Smart Academy — Excellence in Modern Education',
    primary_color: '#059669',
    hero_title: 'Inspiring Future Leaders with Quality Education & Technology',
    hero_subtitle: 'A premier educational institution in Nepal empowering students through science, innovation, bilingual curriculum and holistic development.',
    hero_bg_image: 'https://images.pexels.com/photos/256455/pexels-photo-256455.jpeg',
    principal_name: 'Principal Davidson',
    principal_message: 'Welcome to Nepal Smart Academy! We nurture academic excellence, digital literacy, strong moral values, and creative thinking in every child.',
    principal_photo: 'https://images.pexels.com/photos/3184328/pexels-photo-3184328.jpeg',
    features: [
      { title: 'Digital Classrooms & Labs', desc: 'Interactive smart boards, high-speed computer labs & practical science kits.', icon: 'laptop' },
      { title: 'Smart QR Attendance', desc: 'Automated instant parent notification and real-time attendance verification.', icon: 'qr' },
      { title: 'Holistic Sports & Arts', desc: 'Football grounds, basketball courts, martial arts, music & dance academies.', icon: 'sports' }
    ],
    gallery: [],
    contact_phone: '+977-1-4234567 / 9841234567',
    contact_email: 'info@nepalsmartacademy.edu.np',
    address: 'Kathmandu, Bagmati Province, Nepal',
    announcement_banner: '📢 Online Admissions Open for Academic Year 2081-82! Apply online today.',
    show_admission_cta: true
  });

  const [saving, setSaving] = useState(false);
  const [savedSuccess, setSavedSuccess] = useState(false);

  useEffect(() => {
    fetch('/api/website')
      .then(res => res.json())
      .then(data => {
        if (data && data.school_name) setConfig(data);
      })
      .catch(err => console.log('Visual builder load error:', err));
  }, []);

  const handleSaveToDB = async () => {
    setSaving(true);
    try {
      await fetch('/api/website', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(config)
      });
      setSavedSuccess(true);
      setTimeout(() => setSavedSuccess(false), 3000);
    } catch (err) {
      alert('Failed to publish website changes to Supabase DB');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Builder Top Bar */}
      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-indigo-600 text-white font-black text-xl flex items-center justify-center">
            <Layout className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-xl font-black text-slate-900">Visual School Website Builder</h1>
            <p className="text-xs text-slate-500">
              Live visual editor to edit hero titles, banners, principal's message, announcements & theme colors
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate('/website')}
            className="px-4 py-2 rounded-lg border border-slate-300 text-slate-700 text-xs font-bold hover:bg-slate-50 flex items-center gap-1.5"
          >
            <Eye className="w-4 h-4 text-slate-500" /> Preview Live Site
          </button>

          <button
            onClick={handleSaveToDB}
            disabled={saving}
            className="px-5 py-2 rounded-lg bg-emerald-600 text-white text-xs font-bold hover:bg-emerald-700 transition flex items-center gap-1.5 shadow-xs"
          >
            <Save className="w-4 h-4" /> {saving ? 'Publishing...' : 'Publish to Database'}
          </button>
        </div>
      </div>

      {savedSuccess && (
        <div className="p-4 rounded-xl bg-emerald-100 border border-emerald-300 text-emerald-900 text-xs font-bold flex items-center gap-2">
          <CheckCircle className="w-4 h-4 text-emerald-700" /> Website changes saved and published live to Supabase DB!
        </div>
      )}

      {/* Builder Grid: Left Editor Controls & Right Live Preview Canvas */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Editor Controls Panel */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-5">
          <h2 className="text-base font-extrabold text-slate-900 border-b border-slate-200 pb-3">
            Website Content & Layout Settings
          </h2>

          <div className="space-y-4 text-xs">
            <div>
              <label className="block text-slate-700 font-bold mb-1">School Name (Nepali / English)</label>
              <input
                type="text"
                value={config.school_name}
                onChange={e => setConfig({ ...config, school_name: e.target.value })}
                className="w-full p-2.5 border border-slate-300 rounded-lg font-bold"
              />
            </div>

            <div>
              <label className="block text-slate-700 font-bold mb-1">Tagline / Subtitle</label>
              <input
                type="text"
                value={config.tagline}
                onChange={e => setConfig({ ...config, tagline: e.target.value })}
                className="w-full p-2.5 border border-slate-300 rounded-lg"
              />
            </div>

            <div>
              <label className="block text-slate-700 font-bold mb-1">Top Announcement Banner</label>
              <input
                type="text"
                value={config.announcement_banner}
                onChange={e => setConfig({ ...config, announcement_banner: e.target.value })}
                className="w-full p-2.5 border border-slate-300 rounded-lg"
              />
            </div>

            <div>
              <label className="block text-slate-700 font-bold mb-1">Hero Section Headline</label>
              <textarea
                rows={2}
                value={config.hero_title}
                onChange={e => setConfig({ ...config, hero_title: e.target.value })}
                className="w-full p-2.5 border border-slate-300 rounded-lg font-bold"
              />
            </div>

            <div>
              <label className="block text-slate-700 font-bold mb-1">Hero Section Sub-description</label>
              <textarea
                rows={3}
                value={config.hero_subtitle}
                onChange={e => setConfig({ ...config, hero_subtitle: e.target.value })}
                className="w-full p-2.5 border border-slate-300 rounded-lg"
              />
            </div>

            <div>
              <label className="block text-slate-700 font-bold mb-1">Principal Name</label>
              <input
                type="text"
                value={config.principal_name}
                onChange={e => setConfig({ ...config, principal_name: e.target.value })}
                className="w-full p-2.5 border border-slate-300 rounded-lg"
              />
            </div>

            <div>
              <label className="block text-slate-700 font-bold mb-1">Principal's Message text</label>
              <textarea
                rows={3}
                value={config.principal_message}
                onChange={e => setConfig({ ...config, principal_message: e.target.value })}
                className="w-full p-2.5 border border-slate-300 rounded-lg"
              />
            </div>
          </div>
        </div>

        {/* Live Interactive Preview Canvas */}
        <div className="bg-slate-900 p-4 rounded-2xl border border-slate-800 shadow-xl space-y-3">
          <div className="flex items-center justify-between text-slate-400 text-xs font-bold border-b border-slate-800 pb-2">
            <span>Live Web Canvas Preview</span>
            <span className="text-[10px] bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 px-2 py-0.5 rounded">
              Real-time Sync
            </span>
          </div>

          <div className="bg-slate-950 rounded-xl overflow-hidden border border-slate-800 text-white p-6 space-y-6">
            <div className="text-center space-y-2">
              <span className="text-[10px] bg-emerald-500/20 text-emerald-400 font-bold px-2 py-0.5 rounded uppercase">
                {config.announcement_banner}
              </span>
              <h2 className="text-xl font-black text-white">{config.school_name}</h2>
              <p className="text-xs text-slate-400">{config.tagline}</p>
            </div>

            <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-2 text-center">
              <h3 className="text-sm font-bold text-emerald-400">{config.hero_title}</h3>
              <p className="text-[11px] text-slate-300">{config.hero_subtitle}</p>
            </div>

            <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-2">
              <div className="font-bold text-xs text-white">{config.principal_name}</div>
              <p className="text-[10px] text-slate-400 italic">"{config.principal_message}"</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

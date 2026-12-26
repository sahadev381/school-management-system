import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Globe, Phone, Mail, MapPin, CheckCircle, ArrowRight, UserPlus, Sparkles, Award } from 'lucide-react';
import { WebsiteConfig } from '../../types';

export const SchoolWebsite: React.FC = () => {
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
    gallery: [
      { title: 'Science Exhibition 2081', url: 'https://images.pexels.com/photos/256455/pexels-photo-256455.jpeg' },
      { title: 'Annual Sports Day', url: 'https://images.pexels.com/photos/296301/pexels-photo-296301.jpeg' }
    ],
    contact_phone: '+977-1-4234567 / 9841234567',
    contact_email: 'info@nepalsmartacademy.edu.np',
    address: 'Kathmandu, Bagmati Province, Nepal',
    announcement_banner: '📢 Online Admissions Open for Academic Year 2081-82! Apply online today.',
    show_admission_cta: true
  });

  // Admission Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [form, setForm] = useState({
    applicant_name: '',
    grade_applying: 'Class 8-A',
    guardian_name: '',
    phone: '',
    email: '',
    address: 'Kathmandu'
  });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    fetch('/api/website')
      .then(res => res.json())
      .then(data => {
        if (data && data.school_name) setConfig(data);
      })
      .catch(err => console.log('Website config fallback:', err));
  }, []);

  const handleApply = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await fetch('/api/admissions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...form,
          id: `ADM${Math.floor(1000 + Math.random() * 9000)}`,
          stage: 'Applied',
          submitted_date: new Date().toISOString().split('T')[0]
        })
      });
      setSubmitted(true);
      setTimeout(() => {
        setSubmitted(false);
        setIsModalOpen(false);
      }, 3000);
    } catch (err) {
      alert('Failed to submit application online');
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans">
      {/* Top Banner */}
      {config.announcement_banner && (
        <div className="bg-emerald-600 text-white text-xs font-bold py-2 px-4 text-center flex items-center justify-center gap-2">
          <span>{config.announcement_banner}</span>
          <button
            onClick={() => setIsModalOpen(true)}
            className="underline bg-white/20 px-2 py-0.5 rounded hover:bg-white/30"
          >
            Apply Online
          </button>
        </div>
      )}

      {/* Website Navigation Header */}
      <header className="bg-white/90 backdrop-blur-md border-b border-slate-200 sticky top-0 z-40 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white font-black text-xl flex items-center justify-center shadow-lg">
            S
          </div>
          <div>
            <div className="font-black text-slate-900 text-lg leading-none">{config.school_name}</div>
            <div className="text-[11px] text-slate-500">{config.tagline}</div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate('/website-builder')}
            className="px-3.5 py-1.5 rounded-lg border border-indigo-200 bg-indigo-50 text-indigo-800 text-xs font-bold hover:bg-indigo-100 transition flex items-center gap-1.5"
          >
            <Sparkles className="w-4 h-4 text-indigo-600" /> Edit in Visual Builder
          </button>

          <button
            onClick={() => setIsModalOpen(true)}
            className="px-4 py-2 rounded-lg bg-emerald-600 text-white text-xs font-bold hover:bg-emerald-700 transition shadow-xs"
          >
            Online Admission Form
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative bg-slate-900 text-white py-20 px-6 text-center overflow-hidden">
        <div className="absolute inset-0 opacity-25">
          <img src={config.hero_bg_image} alt="School Campus" className="w-full h-full object-cover" />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto space-y-6">
          <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs font-bold uppercase tracking-wider">
            Admissions Open 2081-82
          </span>
          <h1 className="text-3xl md:text-5xl font-black tracking-tight text-white leading-tight">
            {config.hero_title}
          </h1>
          <p className="text-slate-300 text-sm md:text-base max-w-2xl mx-auto leading-relaxed">
            {config.hero_subtitle}
          </p>
          <div className="flex justify-center gap-4 pt-4">
            <button
              onClick={() => setIsModalOpen(true)}
              className="px-6 py-3 rounded-xl bg-emerald-500 text-slate-950 font-black text-sm hover:bg-emerald-400 transition shadow-lg"
            >
              Start Admission Application
            </button>
            <button
              onClick={() => navigate('/dashboard')}
              className="px-6 py-3 rounded-xl bg-slate-800 text-white font-bold text-sm hover:bg-slate-700 transition border border-slate-700"
            >
              Admin System Login
            </button>
          </div>
        </div>
      </section>

      {/* Principal's Message Section */}
      <section className="py-16 px-6 max-w-6xl mx-auto">
        <div className="bg-white rounded-2xl p-8 border border-slate-200 shadow-md grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
          <div className="space-y-2 text-center md:text-left">
            <div className="w-32 h-32 rounded-2xl overflow-hidden mx-auto md:mx-0 shadow-md border-2 border-emerald-500">
              <img src={config.principal_photo} alt="Principal" className="w-full h-full object-cover" />
            </div>
            <div className="font-black text-slate-900 text-base">{config.principal_name}</div>
            <div className="text-xs text-emerald-600 font-bold">Principal & Campus Director</div>
          </div>
          <div className="md:col-span-2 space-y-4">
            <h2 className="text-2xl font-black text-slate-900">Message from the Principal</h2>
            <p className="text-slate-600 text-sm leading-relaxed italic">
              "{config.principal_message}"
            </p>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-12 bg-slate-100 px-6">
        <div className="max-w-6xl mx-auto space-y-8">
          <div className="text-center space-y-2">
            <h2 className="text-2xl font-black text-slate-900">Why Choose Nepal Smart Academy?</h2>
            <p className="text-xs text-slate-500">State-of-the-art facilities & comprehensive academic care</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {config.features.map((f, i) => (
              <div key={i} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-3">
                <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-700 font-bold flex items-center justify-center">
                  <Award className="w-6 h-6" />
                </div>
                <h3 className="font-bold text-slate-900 text-base">{f.title}</h3>
                <p className="text-xs text-slate-500 leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Footer */}
      <footer className="bg-slate-900 text-slate-400 py-12 px-6 border-t border-slate-800">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 text-xs">
          <div className="space-y-3">
            <div className="font-black text-white text-base">{config.school_name}</div>
            <p className="text-slate-400">{config.tagline}</p>
          </div>
          <div className="space-y-2">
            <div className="font-bold text-white text-sm">Contact Information</div>
            <div className="flex items-center gap-2"><Phone className="w-4 h-4 text-emerald-400" /> {config.contact_phone}</div>
            <div className="flex items-center gap-2"><Mail className="w-4 h-4 text-emerald-400" /> {config.contact_email}</div>
            <div className="flex items-center gap-2"><MapPin className="w-4 h-4 text-emerald-400" /> {config.address}</div>
          </div>
          <div className="space-y-2">
            <div className="font-bold text-white text-sm">Quick Links</div>
            <button onClick={() => navigate('/dashboard')} className="block text-emerald-400 hover:underline">EduManager Pro Admin Workspace</button>
            <button onClick={() => navigate('/website-builder')} className="block text-indigo-400 hover:underline">Visual School Website Builder</button>
          </div>
        </div>
      </footer>

      {/* Online Admission Application Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 space-y-4 shadow-2xl border border-slate-200">
            <div className="flex justify-between items-center border-b border-slate-200 pb-3">
              <h3 className="text-lg font-black text-slate-900">Online Admission Application Form</h3>
              <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-slate-600 font-bold">✕</button>
            </div>

            {submitted ? (
              <div className="p-6 text-center space-y-2 text-emerald-800 bg-emerald-50 rounded-xl border border-emerald-200">
                <CheckCircle className="w-10 h-10 text-emerald-600 mx-auto" />
                <h4 className="font-black text-base">Application Submitted Successfully!</h4>
                <p className="text-xs">Your admission application has been registered into the school database. Our admission desk will call you shortly.</p>
              </div>
            ) : (
              <form onSubmit={handleApply} className="space-y-3 text-xs">
                <div>
                  <label className="block text-slate-700 font-bold mb-1">Student Full Name</label>
                  <input
                    type="text"
                    required
                    value={form.applicant_name}
                    onChange={e => setForm({ ...form, applicant_name: e.target.value })}
                    placeholder="e.g. Rohan Tamang"
                    className="w-full p-2.5 border border-slate-300 rounded-lg focus:outline-none focus:border-emerald-500"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-slate-700 font-bold mb-1">Grade Applying For</label>
                    <select
                      value={form.grade_applying}
                      onChange={e => setForm({ ...form, grade_applying: e.target.value })}
                      className="w-full p-2.5 border border-slate-300 rounded-lg"
                    >
                      <option value="Class 8-A">Grade 8</option>
                      <option value="Class 9-A">Grade 9</option>
                      <option value="Class 10-A">Grade 10</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-slate-700 font-bold mb-1">Guardian Name</label>
                    <input
                      type="text"
                      required
                      value={form.guardian_name}
                      onChange={e => setForm({ ...form, guardian_name: e.target.value })}
                      placeholder="Parent Name"
                      className="w-full p-2.5 border border-slate-300 rounded-lg"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-slate-700 font-bold mb-1">Phone Number</label>
                    <input
                      type="text"
                      required
                      value={form.phone}
                      onChange={e => setForm({ ...form, phone: e.target.value })}
                      placeholder="98XXXXXXXX"
                      className="w-full p-2.5 border border-slate-300 rounded-lg"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-700 font-bold mb-1">Email Address</label>
                    <input
                      type="email"
                      value={form.email}
                      onChange={e => setForm({ ...form, email: e.target.value })}
                      placeholder="parent@example.com"
                      className="w-full p-2.5 border border-slate-300 rounded-lg"
                    />
                  </div>
                </div>

                <div className="flex justify-end gap-2 pt-3">
                  <button
                    type="button"
                    onClick={() => setIsModalOpen(false)}
                    className="px-4 py-2 rounded-lg bg-slate-100 text-slate-600 font-bold"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 rounded-lg bg-emerald-600 text-white font-bold hover:bg-emerald-700"
                  >
                    Submit Application
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

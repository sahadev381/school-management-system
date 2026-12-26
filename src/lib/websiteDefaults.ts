import type { WebsiteConfig } from '../types';

// Single source for the default public-website content, shown until
// GET /api/website returns a saved config. Previously this object was
// copy-pasted into SchoolWebsite and VisualWebsiteBuilder and had
// already drifted (gallery differed); edit it here only.
export const DEFAULT_WEBSITE_CONFIG: WebsiteConfig = {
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
};

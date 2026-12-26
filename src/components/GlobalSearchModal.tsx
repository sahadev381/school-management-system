import React, { useEffect, useState } from 'react';
import { Search, X, CheckCircle, ExternalLink, Database, Cpu } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface GlobalSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export interface FeatureMeta {
  id: number;
  nameEn: string;
  nameNp: string;
  category: string;
  route: string;
  subTab?: string;
  backendSupported: boolean;
  desc: string;
}

export const all50Features: FeatureMeta[] = [
  { id: 1, nameEn: 'Admin Dashboard', nameNp: 'एडमिन ड्यासबोर्ड', category: 'Dashboard', route: '/dashboard', backendSupported: true, desc: 'Overview metrics, live counters, attendance widgets & activity log' },
  { id: 2, nameEn: 'Student Registration', nameNp: 'विद्यार्थी दर्ता', category: 'Student Management', route: '/students', subTab: 'directory', backendSupported: true, desc: 'Register new students with guardians, contact details and auto-roll' },
  { id: 3, nameEn: 'Student Profile', nameNp: 'विद्यार्थी प्रोफाइल', category: 'Student Management', route: '/students', subTab: 'directory', backendSupported: true, desc: 'Full profile cards, health history, guardian details & status' },
  { id: 4, nameEn: 'Student Search & Filter', nameNp: 'विद्यार्थी खोजी र फिल्टर', category: 'Student Management', route: '/students', subTab: 'directory', backendSupported: true, desc: 'Multi-criteria instant filter by class, section, status & blood group' },
  { id: 5, nameEn: 'Admission Management', nameNp: 'भर्ना व्यवस्थापन', category: 'Student Management', route: '/students', subTab: 'admissions', backendSupported: true, desc: 'Pipeline stages: Applied, Verified, Assessment, Offered & Enrolled' },
  { id: 6, nameEn: 'Class & Section', nameNp: 'कक्षा र सेक्सन', category: 'Student Management', route: '/students', subTab: 'classes', backendSupported: false, desc: 'Class room assignments, class teacher allocation & capacity limits' },
  { id: 7, nameEn: 'Student Attendance & QR', nameNp: 'विद्यार्थी हाजिरी तथा QR', category: 'Attendance & QR', route: '/attendance', subTab: 'daily', backendSupported: true, desc: 'Daily attendance register & live QR scanner with instant check-in' },
  { id: 8, nameEn: 'Teacher Attendance', nameNp: 'शिक्षक हाजिरी', category: 'Attendance & QR', route: '/attendance', subTab: 'teacher', backendSupported: false, desc: 'Staff check-in tracking, working hours & monthly percentage' },
  { id: 9, nameEn: 'Teacher Profile', nameNp: 'शिक्षक प्रोफाइल', category: 'Staff & System', route: '/system', subTab: 'staff', backendSupported: true, desc: 'Qualifications, subjects assigned, contact & emergency details' },
  { id: 10, nameEn: 'Staff Management', nameNp: 'कर्मचारी व्यवस्थापन', category: 'Staff & System', route: '/system', subTab: 'staff', backendSupported: true, desc: 'Administrative staff, accountant & support staff directory' },
  { id: 11, nameEn: 'Subject Management', nameNp: 'विषय व्यवस्थापन', category: 'Academics', route: '/academics', subTab: 'setup', backendSupported: false, desc: 'Subject codes, compulsory/optional subjects & teaching load' },
  { id: 12, nameEn: 'Class Routine / Timetable', nameNp: 'कक्षा तालिका', category: 'Academics', route: '/academics', subTab: 'setup', backendSupported: false, desc: 'Period slots, subject schedule & classroom timetable matrix' },
  { id: 13, nameEn: 'Teacher Timetable', nameNp: 'शिक्षक तालिका', category: 'Academics', route: '/academics', subTab: 'setup', backendSupported: false, desc: 'Teacher daily workload & assigned classroom schedule' },
  { id: 14, nameEn: 'Homework & Assignments', nameNp: 'गृहकार्य', category: 'Academics', route: '/academics', subTab: 'learning', backendSupported: false, desc: 'Assign daily homework, submission deadlines & attachment links' },
  { id: 15, nameEn: 'Study Materials / Resources', nameNp: 'अध्ययन सामग्री', category: 'Academics', route: '/academics', subTab: 'learning', backendSupported: false, desc: 'Digital syllabus notes, PDF downloads & reference resources' },
  { id: 16, nameEn: 'Online Exams', nameNp: 'अनलाइन परीक्षा', category: 'Exams & Evaluation', route: '/exams', subTab: 'schedule', backendSupported: false, desc: 'Online quiz engine, question bank & exam duration control' },
  { id: 17, nameEn: 'Exam Timetable', nameNp: 'परीक्षा तालिका', category: 'Exams & Evaluation', route: '/exams', subTab: 'schedule', backendSupported: false, desc: 'Terminal examination routines, hall numbers & exam guidelines' },
  { id: 18, nameEn: 'Marks Entry', nameNp: 'अंक प्रविष्टि', category: 'Exams & Evaluation', route: '/exams', subTab: 'results', backendSupported: false, desc: 'Subject-wise marks entry grid with theory and practical scores' },
  { id: 19, nameEn: 'Exam Results', nameNp: 'नतिजा', category: 'Exams & Evaluation', route: '/exams', subTab: 'results', backendSupported: false, desc: 'Class pass/fail statistics, GPA calculations & position ranks' },
  { id: 20, nameEn: 'Report Cards', nameNp: 'रिपोर्ट कार्ड', category: 'Exams & Evaluation', route: '/exams', subTab: 'reportcards', backendSupported: false, desc: 'Printable bilingual progress report cards with principal signature' },
  { id: 21, nameEn: 'Grading System', nameNp: 'ग्रेडिङ', category: 'Exams & Evaluation', route: '/exams', subTab: 'reportcards', backendSupported: false, desc: 'Standard GPA grading rules (A+, A, B+, B, C+, C, D, E)' },
  { id: 22, nameEn: 'Fee Structure', nameNp: 'शुल्क संरचना', category: 'Finance', route: '/finance', subTab: 'fees', backendSupported: true, desc: 'Tuition, transport, admission & monthly fee breakdown' },
  { id: 23, nameEn: 'Fee Bills & Receipts', nameNp: 'शुल्क बिल र रसिद', category: 'Finance', route: '/finance', subTab: 'fees', backendSupported: true, desc: 'Generate student fee invoices & official payment receipts' },
  { id: 24, nameEn: 'Online Payments', nameNp: 'अनलाइन भुक्तानी', category: 'Finance', route: '/finance', subTab: 'fees', backendSupported: false, desc: 'Digital wallet & bank transfer payment status tracking' },
  { id: 25, nameEn: 'Outstanding Dues', nameNp: 'बाँकी शुल्क', category: 'Finance', route: '/finance', subTab: 'fees', backendSupported: true, desc: 'Pending fee reminders, aging reports & fee defaulters list' },
  { id: 26, nameEn: 'Scholarships', nameNp: 'छात्रवृत्ति', category: 'Finance', route: '/finance', subTab: 'accounts', backendSupported: false, desc: 'Merit & need-based scholarship discounts allocation' },
  { id: 27, nameEn: 'Income & Expenses', nameNp: 'आम्दानी खर्च', category: 'Finance', route: '/finance', subTab: 'accounts', backendSupported: false, desc: 'School operational ledger, expense categories & net cashflow' },
  { id: 28, nameEn: 'Payroll / Salary', nameNp: 'तलब', category: 'Finance', route: '/finance', subTab: 'accounts', backendSupported: false, desc: 'Teacher & staff monthly salary slips, allowances & deductions' },
  { id: 29, nameEn: 'Library Management', nameNp: 'पुस्तकालय', category: 'Operations', route: '/operations', subTab: 'library', backendSupported: true, desc: 'Book catalog search, barcode tags & category organization' },
  { id: 30, nameEn: 'Book Issue & Return', nameNp: 'पुस्तक जारी र फिर्ता', category: 'Operations', route: '/operations', subTab: 'library', backendSupported: false, desc: 'Circulation log, due dates calculation & late fine tracking' },
  { id: 31, nameEn: 'Transport & Routes', nameNp: 'यातायात र रुट', category: 'Operations', route: '/operations', subTab: 'transport', backendSupported: false, desc: 'Bus routes, pickup timing, driver contacts & vehicle assignments' },
  { id: 32, nameEn: 'Hostel Management', nameNp: 'होस्टेल', category: 'Operations', route: '/operations', subTab: 'hostel', backendSupported: false, desc: 'Dormitory room allocation, warden info & mess schedule' },
  { id: 33, nameEn: 'Parent Portal', nameNp: 'अभिभावक पोर्टल', category: 'Portals', route: '/communication', subTab: 'portals', backendSupported: false, desc: 'Parent dashboard for child attendance, fees & progress view' },
  { id: 34, nameEn: 'Student Portal', nameNp: 'विद्यार्थी पोर्टल', category: 'Portals', route: '/communication', subTab: 'portals', backendSupported: false, desc: 'Student portal for assignments, routine, grades & notices' },
  { id: 35, nameEn: 'Teacher Portal', nameNp: 'शिक्षक पोर्टल', category: 'Portals', route: '/communication', subTab: 'portals', backendSupported: false, desc: 'Teacher portal for attendance marking, marks entry & messaging' },
  { id: 36, nameEn: 'Roles & Permissions', nameNp: 'भूमिका र पहुँच', category: 'Staff & System', route: '/system', subTab: 'roles', backendSupported: false, desc: 'Role-based access control (Super Admin, Principal, Teacher, Accountant)' },
  { id: 37, nameEn: 'Notices & Announcements', nameNp: 'सूचना', category: 'Portals', route: '/communication', subTab: 'center', backendSupported: true, desc: 'School bulletin board, exam notices & holiday announcements' },
  { id: 38, nameEn: 'SMS / Email Broadcast', nameNp: 'SMS/इमेल', category: 'Portals', route: '/communication', subTab: 'center', backendSupported: false, desc: 'Bulk SMS & email broadcast simulator for urgent notices' },
  { id: 39, nameEn: 'Parent-Teacher Messaging', nameNp: 'अभिभावक–शिक्षक सन्देश', category: 'Portals', route: '/communication', subTab: 'center', backendSupported: false, desc: 'Direct chat & communication log between teachers and parents' },
  { id: 40, nameEn: 'Events Calendar', nameNp: 'कार्यक्रम क्यालेन्डर', category: 'Portals', route: '/communication', subTab: 'calendar', backendSupported: false, desc: 'Academic calendar, sports day, annual day & festival holidays' },
  { id: 41, nameEn: 'Leave Management', nameNp: 'बिदा व्यवस्थापन', category: 'Attendance & QR', route: '/attendance', subTab: 'leaves', backendSupported: false, desc: 'Student & staff leave approvals and quota calculations' },
  { id: 42, nameEn: 'Leave Applications', nameNp: 'बिदाको आवेदन', category: 'Attendance & QR', route: '/attendance', subTab: 'leaves', backendSupported: false, desc: 'Submit medical & casual leave requests with attachment proofs' },
  { id: 43, nameEn: 'Certificates Generator', nameNp: 'प्रमाणपत्र', category: 'Governance', route: '/records', subTab: 'docs', backendSupported: false, desc: 'Generate Character, Transfer, & Achievement Certificates' },
  { id: 44, nameEn: 'ID Cards Generator', nameNp: 'परिचयपत्र', category: 'Governance', route: '/records', subTab: 'docs', backendSupported: false, desc: 'Printable student & staff ID cards with barcode & QR code' },
  { id: 45, nameEn: 'Document Vault / Files', nameNp: 'कागजात', category: 'Governance', route: '/records', subTab: 'vault', backendSupported: false, desc: 'Secure student documents archive (Birth certificate, Citizenship)' },
  { id: 46, nameEn: 'Complaints & Suggestions', nameNp: 'गुनासो तथा सुझाव', category: 'Governance', route: '/records', subTab: 'welfare', backendSupported: false, desc: 'Grievance box, parent feedback tracking & resolution status' },
  { id: 47, nameEn: 'Discipline & Behavior Log', nameNp: 'अनुशासन र व्यवहार', category: 'Governance', route: '/records', subTab: 'welfare', backendSupported: false, desc: 'Merit/demerit points, disciplinary warnings & conduct rating' },
  { id: 48, nameEn: 'Health Records', nameNp: 'स्वास्थ्य रेकर्ड', category: 'Governance', route: '/records', subTab: 'welfare', backendSupported: false, desc: 'Allergies, blood group details, vaccination log & emergency care' },
  { id: 49, nameEn: 'Reports Download & Print', nameNp: 'रिपोर्ट डाउनलोड र प्रिन्ट', category: 'Governance', route: '/records', subTab: 'exports', backendSupported: false, desc: 'Export PDF & Excel summary reports for all modules' },
  { id: 50, nameEn: 'Data Backup & Restore', nameNp: 'डाटा ब्याकअप र पुनर्स्थापना', category: 'Staff & System', route: '/system', subTab: 'backup', backendSupported: false, desc: 'Full JSON backup export, data restore & database reset' }
];

export const GlobalSearchModal: React.FC<GlobalSearchModalProps> = ({ isOpen, onClose }) => {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const filtered = all50Features.filter(f =>
    f.nameEn.toLowerCase().includes(query.toLowerCase()) ||
    f.nameNp.includes(query) ||
    f.category.toLowerCase().includes(query.toLowerCase()) ||
    f.desc.toLowerCase().includes(query.toLowerCase()) ||
    String(f.id) === query
  );

  const handleSelect = (f: FeatureMeta) => {
    const url = f.subTab ? `${f.route}?tab=${f.subTab}` : f.route;
    navigate(url);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-start justify-center p-4 pt-16">
      <div role="dialog" aria-modal="true" aria-label="Search system features" className="w-full max-w-2xl bg-white rounded-2xl shadow-2xl overflow-hidden border border-slate-200 flex flex-col max-h-[85vh]">
        {/* Search Input Bar */}
        <div className="p-4 border-b border-slate-200 flex items-center gap-3 bg-slate-50">
          <Search className="w-5 h-5 text-emerald-600" />
          <input
            type="text"
            aria-label="Search system features"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search all 50 system features (e.g. Attendance, QR, Fee Bills, ID Cards, Website Builder)..."
            className="flex-1 bg-transparent border-0 text-sm focus:outline-none text-slate-900 font-medium placeholder-slate-400"
            autoFocus
          />
          <button
            onClick={onClose}
            aria-label="Close search"
            className="p-1.5 rounded-lg hover:bg-slate-200 text-slate-500 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Info header */}
        <div className="px-4 py-2 bg-emerald-50/80 border-b border-emerald-100 flex items-center justify-between text-xs text-emerald-800 font-medium">
          <span>Total 50 Modules Categorized into Relevant Menus</span>
          <span className="flex items-center gap-1 text-[11px] bg-emerald-200/60 text-emerald-900 px-2 py-0.5 rounded font-bold">
            <CheckCircle className="w-3 h-3 text-emerald-700" /> {filtered.filter(f => f.backendSupported).length} DB-backed · {filtered.length} shown
          </span>
        </div>

        {/* Results List */}
        <div className="flex-1 overflow-y-auto p-3 space-y-1.5 scrollbar-thin">
          {filtered.length === 0 ? (
            <div className="p-8 text-center text-slate-500 text-sm">
              No matching feature found for "{query}".
            </div>
          ) : (
            filtered.map((f) => (
              <button
                key={f.id}
                onClick={() => handleSelect(f)}
                className="w-full text-left p-3 rounded-xl border border-slate-100 hover:border-emerald-300 hover:bg-emerald-50/40 transition flex items-start justify-between gap-3 group"
              >
                <div className="flex items-start gap-3">
                  <span className="w-7 h-7 rounded-lg bg-slate-100 text-slate-700 font-bold text-xs flex items-center justify-center group-hover:bg-emerald-600 group-hover:text-white transition">
                    #{f.id}
                  </span>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-slate-900 text-sm group-hover:text-emerald-700 transition">
                        {f.nameEn}
                      </span>
                      <span className="text-xs text-slate-500 font-normal">({f.nameNp})</span>
                    </div>
                    <p className="text-xs text-slate-500 mt-0.5">{f.desc}</p>
                    <div className="mt-1.5 flex items-center gap-2">
                      <span className="text-[10px] bg-slate-100 text-slate-600 px-2 py-0.5 rounded font-semibold">
                        {f.category}
                      </span>
                      {f.backendSupported ? (
                        <span className="text-[10px] bg-emerald-100 text-emerald-800 border border-emerald-200 px-1.5 py-0.2 rounded font-bold flex items-center gap-1">
                          <Database className="w-2.5 h-2.5 text-emerald-600" /> Supabase DB Backed
                        </span>
                      ) : (
                        <span className="text-[10px] bg-amber-50 text-amber-800 border border-amber-200 px-1.5 py-0.2 rounded font-medium flex items-center gap-1">
                          <Cpu className="w-2.5 h-2.5 text-amber-600" /> Demo / Frontend
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                <div className="text-xs text-emerald-600 font-bold flex items-center gap-1 opacity-0 group-hover:opacity-100 transition">
                  Open <ExternalLink className="w-3.5 h-3.5" />
                </div>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

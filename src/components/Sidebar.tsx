import React, { useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  Users,
  CalendarCheck,
  BookOpen,
  UserCheck,
  DollarSign,
  Building,
  MessageSquare,
  FileText,
  Settings,
  ChevronRight,
  Globe,
  Palette,
  Sparkles,
  QrCode,
  Shield,
  Layers,
  GraduationCap
} from 'lucide-react';

interface SidebarProps {
  sidebarOpen: boolean;
  setSidebarOpen: (open: boolean) => void;
}

export interface NavCategory {
  id: string;
  titleEn: string;
  titleNp: string;
  icon: React.ElementType;
  items: {
    route: string;
    labelEn: string;
    labelNp: string;
    subTab?: string;
    featureCount?: number;
    badge?: string;
  }[];
}

export const navCategories: NavCategory[] = [
  {
    id: 'dashboard',
    titleEn: 'Dashboard',
    titleNp: 'ड्यासबोर्ड',
    icon: LayoutDashboard,
    items: [
      { route: '/dashboard', labelEn: 'Admin Dashboard', labelNp: 'एडमिन ड्यासबोर्ड', featureCount: 1 }
    ]
  },
  {
    id: 'students',
    titleEn: 'Student Management',
    titleNp: 'विद्यार्थी व्यवस्थापन',
    icon: Users,
    items: [
      { route: '/students', labelEn: 'Directory & Profiles', labelNp: 'दर्ता, प्रोफाइल र खोजी', subTab: 'directory', featureCount: 3 },
      { route: '/students', labelEn: 'Admissions & Enrollment', labelNp: 'भर्ना व्यवस्थापन', subTab: 'admissions', featureCount: 1 },
      { route: '/students', labelEn: 'Classes & Sections', labelNp: 'कक्षा र सेक्सन', subTab: 'classes', featureCount: 1 }
    ]
  },
  {
    id: 'attendance',
    titleEn: 'Attendance & QR',
    titleNp: 'हाजिरी तथा QR',
    icon: CalendarCheck,
    items: [
      { route: '/attendance', labelEn: 'Student Register & QR', labelNp: 'विद्यार्थी हाजिरी र QR', subTab: 'daily', badge: 'QR Live', featureCount: 1 },
      { route: '/attendance', labelEn: 'Teacher Attendance', labelNp: 'शिक्षक हाजिरी', subTab: 'teacher', featureCount: 1 },
      { route: '/attendance', labelEn: 'Leave Management', labelNp: 'बिदा व्यवस्थापन र आवेदन', subTab: 'leaves', featureCount: 2 }
    ]
  },
  {
    id: 'academics',
    titleEn: 'Academics & Learning',
    titleNp: 'शैक्षिक तथा सिकाइ',
    icon: BookOpen,
    items: [
      { route: '/academics', labelEn: 'Subjects & Timetables', labelNp: 'विषय र कक्षा-शिक्षक तालिका', subTab: 'setup', featureCount: 3 },
      { route: '/academics', labelEn: 'Homework & Resources', labelNp: 'गृहकार्य र अध्ययन सामग्री', subTab: 'learning', featureCount: 2 }
    ]
  },
  {
    id: 'exams',
    titleEn: 'Exams & Evaluation',
    titleNp: 'परीक्षा तथा नतिजा',
    icon: GraduationCap,
    items: [
      { route: '/exams', labelEn: 'Exams & Schedule', labelNp: 'अनलाइन र तालिका', subTab: 'schedule', featureCount: 2 },
      { route: '/exams', labelEn: 'Marks & Results', labelNp: 'अंक प्रविष्टि र नतिजा', subTab: 'results', featureCount: 2 },
      { route: '/exams', labelEn: 'Report Cards & Grading', labelNp: 'रिपोर्ट कार्ड र ग्रेडिङ', subTab: 'reportcards', featureCount: 2 }
    ]
  },
  {
    id: 'finance',
    titleEn: 'Finance & Accounts',
    titleNp: 'वित्त तथा लेखा',
    icon: DollarSign,
    items: [
      { route: '/finance', labelEn: 'Fees, Billing & Dues', labelNp: 'शुल्क संरचना, रसिद र भुक्तानी', subTab: 'fees', featureCount: 4 },
      { route: '/finance', labelEn: 'Scholarships & Accounts', labelNp: 'छात्रवृत्ति, आय-व्यय र तलब', subTab: 'accounts', featureCount: 3 }
    ]
  },
  {
    id: 'operations',
    titleEn: 'School Operations',
    titleNp: 'विद्यालय सञ्चालन',
    icon: Building,
    items: [
      { route: '/operations', labelEn: 'Library Management', labelNp: 'पुस्तकालय र पुस्तक फिर्ता', subTab: 'library', featureCount: 2 },
      { route: '/operations', labelEn: 'Transport & Routes', labelNp: 'यातायात र रुट', subTab: 'transport', featureCount: 1 },
      { route: '/operations', labelEn: 'Hostel Management', labelNp: 'होस्टेल व्यवस्थापन', subTab: 'hostel', featureCount: 1 }
    ]
  },
  {
    id: 'communication',
    titleEn: 'Portals & Messaging',
    titleNp: 'पोर्टल तथा सञ्चार',
    icon: MessageSquare,
    items: [
      { route: '/communication', labelEn: 'Notices, SMS & Messages', labelNp: 'सूचना, SMS र सन्देश', subTab: 'center', featureCount: 3 },
      { route: '/communication', labelEn: 'Role Portals (Parent/Student/Teacher)', labelNp: 'अभिभावक, विद्यार्थी र शिक्षक पोर्टल', subTab: 'portals', featureCount: 3 },
      { route: '/communication', labelEn: 'Events Calendar', labelNp: 'कार्यक्रम क्यालेन्डर', subTab: 'calendar', featureCount: 1 }
    ]
  },
  {
    id: 'records',
    titleEn: 'Governance & Welfare',
    titleNp: 'प्रशासन तथा विद्यार्थी हित',
    icon: FileText,
    items: [
      { route: '/records', labelEn: 'Certificates & ID Cards', labelNp: 'प्रमाणपत्र र परिचयपत्र', subTab: 'docs', featureCount: 2 },
      { route: '/records', labelEn: 'Document Vault', labelNp: 'कागजात र फाइलिङ', subTab: 'vault', featureCount: 1 },
      { route: '/records', labelEn: 'Complaints, Discipline & Health', labelNp: 'गुनासो, अनुशासन र स्वास्थ्य', subTab: 'welfare', featureCount: 3 },
      { route: '/records', labelEn: 'Reports & Export', labelNp: 'रिपोर्ट डाउनलोड र प्रिन्ट', subTab: 'exports', featureCount: 1 }
    ]
  },
  {
    id: 'system',
    titleEn: 'Staff & System Data',
    titleNp: 'कर्मचारी तथा सुरक्षा',
    icon: Settings,
    items: [
      { route: '/system', labelEn: 'Teachers & Staff Profiles', labelNp: 'शिक्षक र कर्मचारी व्यवस्थापन', subTab: 'staff', featureCount: 3 },
      { route: '/system', labelEn: 'Roles & Access Control', labelNp: 'भूमिका र पहुँच', subTab: 'roles', featureCount: 1 },
      { route: '/system', labelEn: 'Data Backup & Restore', labelNp: 'डाटा ब्याकअप र पुनर्स्थापना', subTab: 'backup', featureCount: 1 }
    ]
  },
  {
    id: 'website',
    titleEn: 'Public Site & Builder',
    titleNp: 'वेबसाइट र भिजुअल बिल्डर',
    icon: Globe,
    items: [
      { route: '/website', labelEn: 'Public School Website', labelNp: 'सार्वजनिक स्कुल वेबसाइट', badge: 'Public' },
      { route: '/website-builder', labelEn: 'Visual Builder', labelNp: 'भिजुअल बिल्डर', badge: 'Live Builder' }
    ]
  }
];

export const Sidebar: React.FC<SidebarProps> = ({ sidebarOpen, setSidebarOpen }) => {
  const location = useLocation();
  const [expanded, setExpanded] = useState<Record<string, boolean>>({
    dashboard: true,
    students: true,
    attendance: true,
    academics: true,
    exams: true,
    finance: true,
    operations: true,
    communication: true,
    records: true,
    system: true,
    website: true
  });

  const toggleCategory = (id: string) => {
    setExpanded(prev => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <>
      {/* Mobile backdrop */}
      {sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs z-50 lg:hidden"
        />
      )}

      <aside
        className={`fixed top-0 bottom-0 left-0 w-72 bg-[#111c24] text-slate-300 z-50 flex flex-col border-r border-slate-800 transition-transform duration-200 lg:translate-x-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Brand header */}
        <div className="h-16 px-4 flex items-center justify-between border-b border-slate-800/80 bg-[#0d161d]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-600 to-teal-400 text-slate-950 font-black text-xl flex items-center justify-center shadow-lg shadow-emerald-500/20">
              E
            </div>
            <div>
              <div className="flex items-center gap-1.5 font-black text-white text-base tracking-tight">
                <span>EduManager</span>
                <span className="text-[10px] uppercase font-extrabold tracking-wider bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 px-1.5 py-0.5 rounded">
                  PRO
                </span>
              </div>
              <div className="text-[11px] text-slate-400">नेपाल डिजिटल शिक्षा · 50 Features</div>
            </div>
          </div>
        </div>

        {/* Categories Nav */}
        <nav className="flex-1 overflow-y-auto p-3 space-y-1 scrollbar-thin">
          <div className="px-3 py-1.5 text-[10px] font-bold text-slate-400 uppercase tracking-widest flex items-center justify-between">
            <span>System Modules</span>
            <span className="text-[9px] bg-slate-800 text-emerald-400 px-1.5 py-0.5 rounded font-mono">
              50 / 50 Ready
            </span>
          </div>

          {navCategories.map((cat) => {
            const Icon = cat.icon;
            const isOpen = expanded[cat.id];
            const isCatActive = cat.items.some(item => location.pathname === item.route);

            return (
              <div key={cat.id} className="rounded-lg overflow-hidden">
                <button
                  onClick={() => toggleCategory(cat.id)}
                  className={`w-full px-3 py-2 flex items-center justify-between text-xs font-semibold transition rounded-lg ${
                    isCatActive
                      ? 'bg-slate-800/90 text-emerald-400 font-bold'
                      : 'text-slate-300 hover:bg-slate-800/50 hover:text-white'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <Icon className={`w-4 h-4 ${isCatActive ? 'text-emerald-400' : 'text-slate-400'}`} />
                    <div className="text-left">
                      <div>{cat.titleEn}</div>
                      <div className="text-[10px] text-slate-500 font-normal">{cat.titleNp}</div>
                    </div>
                  </div>
                  <ChevronRight
                    className={`w-3.5 h-3.5 text-slate-500 transition-transform duration-200 ${
                      isOpen ? 'rotate-90' : ''
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="ml-5 pl-2 border-l border-slate-800 my-1 space-y-0.5">
                    {cat.items.map((item, idx) => {
                      const searchParams = new URLSearchParams(location.search);
                      const currentTab = searchParams.get('tab');
                      const isActive =
                        location.pathname === item.route &&
                        (!item.subTab || currentTab === item.subTab || (!currentTab && idx === 0));

                      const targetUrl = item.subTab ? `${item.route}?tab=${item.subTab}` : item.route;

                      return (
                        <NavLink
                          key={idx}
                          to={targetUrl}
                          onClick={() => setSidebarOpen(false)}
                          className={`block px-3 py-1.5 text-[11px] rounded-md transition ${
                            isActive
                              ? 'bg-emerald-500/15 text-emerald-300 font-bold'
                              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/40'
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <div>
                              <div>{item.labelEn}</div>
                              <div className="text-[9px] text-slate-400 font-normal">{item.labelNp}</div>
                            </div>
                            {item.badge && (
                              <span className="text-[9px] bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 px-1.5 py-0.2 rounded font-mono">
                                {item.badge}
                              </span>
                            )}
                          </div>
                        </NavLink>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        {/* Sidebar Footer */}
        <div className="p-3 border-t border-slate-800/80 bg-[#0c151c] text-xs">
          <div className="flex items-center gap-2.5 p-2 rounded-lg bg-slate-900/60 border border-slate-800">
            <div className="w-8 h-8 rounded-lg bg-emerald-600 text-white font-bold text-xs flex items-center justify-center">
              AD
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-white font-bold truncate">Super Administrator</div>
              <div className="text-[10px] text-emerald-400 flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                <span>All 50 Features Active</span>
              </div>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
};

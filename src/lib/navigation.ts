import {
  LayoutDashboard, Users, CalendarCheck, BookOpen, DollarSign,
  Building, MessageSquare, FileText, Settings, Globe, GraduationCap,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

// Single source of truth for navigation metadata (sidebar, breadcrumbs,
// demo labelling). Previously this data was duplicated in Sidebar.tsx,
// GlobalSearchModal, App.tsx's breadcrumb chain, and Dashboard's menu
// grid, and the copies had drifted (e.g. demo pages labelled DB-backed).
//
// `status` is the honesty contract:
// - 'real'    — backed by /api/*
// - 'partial' — part real, part frontend-only (see per-tab reality)
// - 'demo'    — hardcoded preview content, nothing is saved
export type PageStatus = 'real' | 'demo' | 'partial';

export interface NavItem {
  route: string;
  labelEn: string;
  labelNp: string;
  subTab?: string;
  featureCount?: number;
  badge?: string;
  status: PageStatus;
}

export interface NavCategory {
  id: string;
  titleEn: string;
  titleNp: string;
  icon: LucideIcon;
  items: NavItem[];
}

export const NAV_CATEGORIES: NavCategory[] = [
  {
    id: 'dashboard',
    titleEn: 'Dashboard',
    titleNp: 'ड्यासबोर्ड',
    icon: LayoutDashboard,
    items: [
      { route: '/dashboard', labelEn: 'Admin Dashboard', labelNp: 'एडमिन ड्यासबोर्ड', featureCount: 1, status: 'real' }
    ]
  },
  {
    id: 'students',
    titleEn: 'Student Management',
    titleNp: 'विद्यार्थी व्यवस्थापन',
    icon: Users,
    items: [
      { route: '/students', labelEn: 'Directory & Profiles', labelNp: 'दर्ता, प्रोफाइल र खोजी', subTab: 'directory', featureCount: 3, status: 'real' },
      { route: '/students', labelEn: 'Admissions & Enrollment', labelNp: 'भर्ना व्यवस्थापन', subTab: 'admissions', featureCount: 1, status: 'real' },
      { route: '/students', labelEn: 'Classes & Sections', labelNp: 'कक्षा र सेक्सन', subTab: 'classes', featureCount: 1, status: 'demo' }
    ]
  },
  {
    id: 'attendance',
    titleEn: 'Attendance & QR',
    titleNp: 'हाजिरी तथा QR',
    icon: CalendarCheck,
    items: [
      { route: '/attendance', labelEn: 'Student Register & QR', labelNp: 'विद्यार्थी हाजिरी र QR', subTab: 'daily', badge: 'QR Live', featureCount: 1, status: 'real' },
      { route: '/attendance', labelEn: 'Teacher Attendance', labelNp: 'शिक्षक हाजिरी', subTab: 'teacher', featureCount: 1, status: 'demo' },
      { route: '/attendance', labelEn: 'Leave Management', labelNp: 'बिदा व्यवस्थापन र आवेदन', subTab: 'leaves', featureCount: 2, status: 'demo' }
    ]
  },
  {
    id: 'academics',
    titleEn: 'Academics & Learning',
    titleNp: 'शैक्षिक तथा सिकाइ',
    icon: BookOpen,
    items: [
      { route: '/academics', labelEn: 'Subjects & Timetables', labelNp: 'विषय र कक्षा-शिक्षक तालिका', subTab: 'setup', featureCount: 3, status: 'demo' },
      { route: '/academics', labelEn: 'Homework & Resources', labelNp: 'गृहकार्य र अध्ययन सामग्री', subTab: 'learning', featureCount: 2, status: 'demo' }
    ]
  },
  {
    id: 'exams',
    titleEn: 'Exams & Evaluation',
    titleNp: 'परीक्षा तथा नतिजा',
    icon: GraduationCap,
    items: [
      { route: '/exams', labelEn: 'Exams & Schedule', labelNp: 'अनलाइन र तालिका', subTab: 'schedule', featureCount: 2, status: 'demo' },
      { route: '/exams', labelEn: 'Marks & Results', labelNp: 'अंक प्रविष्टि र नतिजा', subTab: 'results', featureCount: 2, status: 'demo' },
      { route: '/exams', labelEn: 'Report Cards & Grading', labelNp: 'रिपोर्ट कार्ड र ग्रेडिङ', subTab: 'reportcards', featureCount: 2, status: 'demo' }
    ]
  },
  {
    id: 'finance',
    titleEn: 'Finance & Accounts',
    titleNp: 'वित्त तथा लेखा',
    icon: DollarSign,
    items: [
      { route: '/finance', labelEn: 'Fees, Billing & Dues', labelNp: 'शुल्क संरचना, रसिद र भुक्तानी', subTab: 'fees', featureCount: 4, status: 'real' },
      { route: '/finance', labelEn: 'Scholarships & Accounts', labelNp: 'छात्रवृत्ति, आय-व्यय र तलब', subTab: 'accounts', featureCount: 3, status: 'demo' }
    ]
  },
  {
    id: 'operations',
    titleEn: 'School Operations',
    titleNp: 'विद्यालय सञ्चालन',
    icon: Building,
    items: [
      { route: '/operations', labelEn: 'Library Management', labelNp: 'पुस्तकालय र पुस्तक फिर्ता', subTab: 'library', featureCount: 2, status: 'real' },
      { route: '/operations', labelEn: 'Transport & Routes', labelNp: 'यातायात र रुट', subTab: 'transport', featureCount: 1, status: 'demo' },
      { route: '/operations', labelEn: 'Hostel Management', labelNp: 'होस्टेल व्यवस्थापन', subTab: 'hostel', featureCount: 1, status: 'demo' }
    ]
  },
  {
    id: 'communication',
    titleEn: 'Portals & Messaging',
    titleNp: 'पोर्टल तथा सञ्चार',
    icon: MessageSquare,
    items: [
      { route: '/communication', labelEn: 'Notices, SMS & Messages', labelNp: 'सूचना, SMS र सन्देश', subTab: 'center', featureCount: 3, status: 'partial' },
      { route: '/communication', labelEn: 'Role Portals (Parent/Student/Teacher)', labelNp: 'अभिभावक, विद्यार्थी र शिक्षक पोर्टल', subTab: 'portals', featureCount: 3, status: 'demo' },
      { route: '/communication', labelEn: 'Events Calendar', labelNp: 'कार्यक्रम क्यालेन्डर', subTab: 'calendar', featureCount: 1, status: 'demo' }
    ]
  },
  {
    id: 'records',
    titleEn: 'Governance & Welfare',
    titleNp: 'प्रशासन तथा विद्यार्थी हित',
    icon: FileText,
    items: [
      { route: '/records', labelEn: 'Certificates & ID Cards', labelNp: 'प्रमाणपत्र र परिचयपत्र', subTab: 'docs', featureCount: 2, status: 'demo' },
      { route: '/records', labelEn: 'Document Vault', labelNp: 'कागजात र फाइलिङ', subTab: 'vault', featureCount: 1, status: 'demo' },
      { route: '/records', labelEn: 'Complaints, Discipline & Health', labelNp: 'गुनासो, अनुशासन र स्वास्थ्य', subTab: 'welfare', featureCount: 3, status: 'demo' },
      { route: '/records', labelEn: 'Reports & Export', labelNp: 'रिपोर्ट डाउनलोड र प्रिन्ट', subTab: 'exports', featureCount: 1, status: 'demo' }
    ]
  },
  {
    id: 'system',
    titleEn: 'Staff & System Data',
    titleNp: 'कर्मचारी तथा सुरक्षा',
    icon: Settings,
    items: [
      { route: '/system', labelEn: 'Teachers & Staff Profiles', labelNp: 'शिक्षक र कर्मचारी व्यवस्थापन', subTab: 'staff', featureCount: 3, status: 'real' },
      { route: '/system', labelEn: 'Roles & Access Control', labelNp: 'भूमिका र पहुँच', subTab: 'roles', featureCount: 1, status: 'demo' },
      { route: '/system', labelEn: 'Data Backup & Restore', labelNp: 'डाटा ब्याकअप र पुनर्स्थापना', subTab: 'backup', featureCount: 1, status: 'demo' }
    ]
  },
  {
    id: 'website',
    titleEn: 'Public Site & Builder',
    titleNp: 'वेबसाइट र भिजुअल बिल्डर',
    icon: Globe,
    items: [
      { route: '/website', labelEn: 'Public School Website', labelNp: 'सार्वजनिक स्कुल वेबसाइट', badge: 'Public', status: 'real' },
      { route: '/website-builder', labelEn: 'Visual Builder', labelNp: 'भिजुअल बिल्डर', badge: 'Live Builder', status: 'real' }
    ]
  }
];

// Find the nav item for a pathname (+ optional ?tab=). Falls back to the
// first item for the route, matching how pages pick their default tab.
export function navItemFor(pathname: string, tab?: string | null): NavItem | undefined {
  for (const cat of NAV_CATEGORIES) {
    const forRoute = cat.items.filter((i) => i.route === pathname);
    if (!forRoute.length) continue;
    return forRoute.find((i) => i.subTab && i.subTab === tab) || forRoute[0];
  }
  return undefined;
}

export function breadcrumbFor(pathname: string): { group: string; current: string } {
  for (const cat of NAV_CATEGORIES) {
    const item = cat.items.find((i) => i.route === pathname);
    if (item) return { group: cat.titleEn, current: item.labelEn };
  }
  return { group: 'Dashboard', current: 'Admin Executive Dashboard' };
}

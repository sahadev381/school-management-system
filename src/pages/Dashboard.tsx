import React, { useState, useEffect } from 'react';
import {
  Users,
  CheckCircle,
  Clock,
  DollarSign,
  AlertTriangle,
  QrCode,
  TrendingUp,
  ArrowRight,
  BookOpen,
  Calendar,
  Globe,
  Plus
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const DashboardPage: React.FC = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    totalStudents: 148,
    attendanceToday: 94.6,
    activeTeachers: 24,
    pendingFees: 48500,
    onlineAdmissions: 12
  });

  useEffect(() => {
    // Simulated fetch from API route /api/students
    fetch('/api/students')
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data) && data.length > 0) {
          setStats(prev => ({ ...prev, totalStudents: data.length }));
        }
      })
      .catch(err => console.log('DB fetch fallback ready:', err))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="space-y-6">
      {/* Banner */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-slate-900 via-slate-800 to-emerald-950 text-white p-6 md:p-8 shadow-xl">
        <div className="relative z-10 space-y-2 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs font-bold">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
            <span>नेपाल डिजिटल शिक्षा प्रणाली · 50 Features Ready</span>
          </div>
          <h1 className="text-2xl md:text-3xl font-black tracking-tight text-white">
            EduManager Pro — Admin Executive Dashboard
          </h1>
          <p className="text-slate-300 text-xs md:text-sm leading-relaxed">
            Complete school management suite with 50 restored features, live student database, student & teacher attendance with real-time camera QR scanner, fee billing, and a visual website builder.
          </p>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold">
            <Users className="w-6 h-6" />
          </div>
          <div>
            <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Students</div>
            <div className="text-2xl font-black text-slate-900">{stats.totalStudents}</div>
            <div className="text-[10px] text-emerald-600 font-semibold">+12 this term</div>
          </div>
        </div>

        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-teal-100 text-teal-700 flex items-center justify-center font-bold">
            <CheckCircle className="w-6 h-6" />
          </div>
          <div>
            <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Attendance</div>
            <div className="text-2xl font-black text-slate-900">{stats.attendanceToday}%</div>
            <div className="text-[10px] text-teal-600 font-semibold">Today's Rate</div>
          </div>
        </div>

        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-indigo-100 text-indigo-700 flex items-center justify-center font-bold">
            <BookOpen className="w-6 h-6" />
          </div>
          <div>
            <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Teachers</div>
            <div className="text-2xl font-black text-slate-900">{stats.activeTeachers}</div>
            <div className="text-[10px] text-indigo-600 font-semibold">Active Staff</div>
          </div>
        </div>

        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center font-bold">
            <DollarSign className="w-6 h-6" />
          </div>
          <div>
            <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Pending Dues</div>
            <div className="text-xl font-black text-amber-700">Rs. {stats.pendingFees.toLocaleString()}</div>
            <div className="text-[10px] text-amber-600 font-semibold">14 Defaulters</div>
          </div>
        </div>

        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-purple-100 text-purple-700 flex items-center justify-center font-bold">
            <Globe className="w-6 h-6" />
          </div>
          <div>
            <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Online Admissions</div>
            <div className="text-2xl font-black text-slate-900">{stats.onlineAdmissions}</div>
            <div className="text-[10px] text-purple-600 font-semibold">New Applications</div>
          </div>
        </div>
      </div>

      {/* Quick Launch Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-extrabold uppercase tracking-wider text-slate-400">Attendance Engine</span>
            <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-100 text-emerald-800">Camera Enabled</span>
          </div>
          <h3 className="text-base font-bold text-slate-900">QR Student & Teacher Attendance</h3>
          <p className="text-xs text-slate-500 leading-relaxed">
            Scan student QR ID cards live or click manual check-in to log attendance instantly into the database.
          </p>
          <button
            onClick={() => navigate('/attendance?tab=daily')}
            className="w-full py-2.5 px-4 rounded-lg bg-emerald-600 text-white font-bold text-xs hover:bg-emerald-700 transition flex items-center justify-center gap-2"
          >
            <QrCode className="w-4 h-4" /> Open QR Scanner Module
          </button>
        </div>

        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-extrabold uppercase tracking-wider text-slate-400">Website Builder</span>
            <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-indigo-100 text-indigo-800">Live Editor</span>
          </div>
          <h3 className="text-base font-bold text-slate-900">Visual School Website Builder</h3>
          <p className="text-xs text-slate-500 leading-relaxed">
            Customize school hero banners, announcements, principal's message, photo gallery, theme colors & publish online.
          </p>
          <button
            onClick={() => navigate('/website-builder')}
            className="w-full py-2.5 px-4 rounded-lg bg-indigo-600 text-white font-bold text-xs hover:bg-indigo-700 transition flex items-center justify-center gap-2"
          >
            <Globe className="w-4 h-4" /> Launch Visual Builder
          </button>
        </div>

        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-extrabold uppercase tracking-wider text-slate-400">Student Portal</span>
            <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-slate-100 text-slate-800">Full Directory</span>
          </div>
          <h3 className="text-base font-bold text-slate-900">Student Registration & Profiles</h3>
          <p className="text-xs text-slate-500 leading-relaxed">
            Manage student records, search/filter by class, view health records, and print official ID Cards.
          </p>
          <button
            onClick={() => navigate('/students')}
            className="w-full py-2.5 px-4 rounded-lg bg-slate-800 text-white font-bold text-xs hover:bg-slate-900 transition flex items-center justify-center gap-2"
          >
            <Users className="w-4 h-4" /> Manage Students
          </button>
        </div>
      </div>

      {/* Activity Log & Quick Features Matrix */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-extrabold text-slate-900">System Activity & Live Logs</h3>
            <span className="text-[10px] bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded font-bold">
              Supabase Connected
            </span>
          </div>

          <div className="space-y-3 text-xs">
            <div className="p-3 rounded-lg bg-slate-50 border border-slate-100 flex items-start gap-3">
              <div className="w-2 h-2 rounded-full bg-emerald-500 mt-1.5 flex-shrink-0"></div>
              <div>
                <p className="font-bold text-slate-800">QR Attendance system initialized</p>
                <p className="text-slate-500 text-[11px]">Class 10-A attendance register updated with live scan records</p>
                <span className="text-[10px] text-slate-400">10 mins ago</span>
              </div>
            </div>

            <div className="p-3 rounded-lg bg-slate-50 border border-slate-100 flex items-start gap-3">
              <div className="w-2 h-2 rounded-full bg-indigo-500 mt-1.5 flex-shrink-0"></div>
              <div>
                <p className="font-bold text-slate-800">Online Admission Application received</p>
                <p className="text-slate-500 text-[11px]">Applicant Rohan Tamang applied for Grade 8-A</p>
                <span className="text-[10px] text-slate-400">45 mins ago</span>
              </div>
            </div>

            <div className="p-3 rounded-lg bg-slate-50 border border-slate-100 flex items-start gap-3">
              <div className="w-2 h-2 rounded-full bg-amber-500 mt-1.5 flex-shrink-0"></div>
              <div>
                <p className="font-bold text-slate-800">Fee Bill #INV-2081-08 generated</p>
                <p className="text-slate-500 text-[11px]">Rs. 4,500 bill generated for Emma Wilson</p>
                <span className="text-[10px] text-slate-400">2 hours ago</span>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-extrabold text-slate-900">Categorized Menu Overview (All 50 Features)</h3>
            <span className="text-xs text-slate-500 font-bold">10 Groups</span>
          </div>

          <div className="grid grid-cols-2 gap-2 text-xs">
            <button
              onClick={() => navigate('/students')}
              className="p-3 rounded-lg border border-slate-200 bg-slate-50 hover:bg-emerald-50 hover:border-emerald-300 transition text-left"
            >
              <div className="font-bold text-slate-800">1. Student Management</div>
              <div className="text-[10px] text-slate-500">5 Features (Profiles, Search, Admissions)</div>
            </button>

            <button
              onClick={() => navigate('/attendance')}
              className="p-3 rounded-lg border border-slate-200 bg-slate-50 hover:bg-emerald-50 hover:border-emerald-300 transition text-left"
            >
              <div className="font-bold text-slate-800">2. Attendance & QR</div>
              <div className="text-[10px] text-slate-500">4 Features (Daily, Teacher, Leaves)</div>
            </button>

            <button
              onClick={() => navigate('/academics')}
              className="p-3 rounded-lg border border-slate-200 bg-slate-50 hover:bg-emerald-50 hover:border-emerald-300 transition text-left"
            >
              <div className="font-bold text-slate-800">3. Academics & Learning</div>
              <div className="text-[10px] text-slate-500">5 Features (Timetables, Homework, Notes)</div>
            </button>

            <button
              onClick={() => navigate('/exams')}
              className="p-3 rounded-lg border border-slate-200 bg-slate-50 hover:bg-emerald-50 hover:border-emerald-300 transition text-left"
            >
              <div className="font-bold text-slate-800">4. Exams & Evaluation</div>
              <div className="text-[10px] text-slate-500">6 Features (Marks, Results, Reports)</div>
            </button>

            <button
              onClick={() => navigate('/finance')}
              className="p-3 rounded-lg border border-slate-200 bg-slate-50 hover:bg-emerald-50 hover:border-emerald-300 transition text-left"
            >
              <div className="font-bold text-slate-800">5. Finance & Accounts</div>
              <div className="text-[10px] text-slate-500">7 Features (Fees, Bills, Payroll)</div>
            </button>

            <button
              onClick={() => navigate('/operations')}
              className="p-3 rounded-lg border border-slate-200 bg-slate-50 hover:bg-emerald-50 hover:border-emerald-300 transition text-left"
            >
              <div className="font-bold text-slate-800">6. School Operations</div>
              <div className="text-[10px] text-slate-500">4 Features (Library, Transport, Hostel)</div>
            </button>

            <button
              onClick={() => navigate('/communication')}
              className="p-3 rounded-lg border border-slate-200 bg-slate-50 hover:bg-emerald-50 hover:border-emerald-300 transition text-left"
            >
              <div className="font-bold text-slate-800">7. Portals & Messaging</div>
              <div className="text-[10px] text-slate-500">7 Features (Portals, SMS, Notices)</div>
            </button>

            <button
              onClick={() => navigate('/records')}
              className="p-3 rounded-lg border border-slate-200 bg-slate-50 hover:bg-emerald-50 hover:border-emerald-300 transition text-left"
            >
              <div className="font-bold text-slate-800">8. Governance & Welfare</div>
              <div className="text-[10px] text-slate-500">7 Features (ID Cards, Certificates, Complaints)</div>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

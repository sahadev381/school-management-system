import React from 'react';
import { useSearchParams } from 'react-router-dom';
import { BookOpen, Calendar, FileText, CheckSquare } from 'lucide-react';

export const AcademicsManagement: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeTab = searchParams.get('tab') || 'setup';

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 pb-4">
        <div>
          <h1 className="text-2xl font-black text-slate-900">Academics & Learning</h1>
          <p className="text-xs text-slate-500 mt-1">
            Features 11, 12, 13, 14 & 15: Subject Management, Class & Teacher Timetables, Homework & Study Materials
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setSearchParams({ tab: 'setup' })}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
              activeTab === 'setup' ? 'bg-emerald-600 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            Subjects & Routines (#11,#12,#13)
          </button>
          <button
            onClick={() => setSearchParams({ tab: 'learning' })}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
              activeTab === 'learning' ? 'bg-emerald-600 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            Homework & Resources (#14,#15)
          </button>
        </div>
      </div>

      {activeTab === 'setup' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs space-y-4">
              <h2 className="text-base font-extrabold text-slate-900">Subject Management</h2>
              <div className="space-y-2 text-xs">
                {[
                  { code: 'SCI101', name: 'Science & Physics', teacher: 'Dr. Sarah Mitchell', periods: 6 },
                  { code: 'MTH102', name: 'Mathematics & Geometry', teacher: 'David Kim', periods: 6 },
                  { code: 'ENG103', name: 'English Literature', teacher: 'Robert Chen', periods: 5 },
                  { code: 'SOC104', name: 'Social Studies', teacher: 'Asha Sharma', periods: 4 }
                ].map(s => (
                  <div key={s.code} className="p-3 rounded-lg border border-slate-100 bg-slate-50 flex items-center justify-between">
                    <div>
                      <span className="font-mono text-emerald-700 font-bold">{s.code}</span> — <span className="font-bold text-slate-900">{s.name}</span>
                      <div className="text-[10px] text-slate-500">Teacher: {s.teacher}</div>
                    </div>
                    <span className="px-2 py-0.5 rounded bg-slate-200 text-slate-700 font-bold text-[10px]">{s.periods} hrs/wk</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs space-y-4">
              <h2 className="text-base font-extrabold text-slate-900">Class 10-A Timetable Routine</h2>
              <div className="space-y-2 text-xs">
                {[
                  { period: 'Period 1 (09:00 - 09:45)', subject: 'Mathematics', teacher: 'David Kim' },
                  { period: 'Period 2 (09:45 - 10:30)', subject: 'Science', teacher: 'Dr. Sarah Mitchell' },
                  { period: 'Period 3 (10:45 - 11:30)', subject: 'English', teacher: 'Robert Chen' },
                  { period: 'Period 4 (11:30 - 12:15)', subject: 'Computer Science', teacher: 'Nirajan Adhikari' }
                ].map((p, idx) => (
                  <div key={idx} className="p-3 rounded-lg border border-slate-100 bg-slate-50 flex items-center justify-between">
                    <div>
                      <div className="font-bold text-slate-900">{p.period}</div>
                      <div className="text-[10px] text-slate-500">{p.subject} ({p.teacher})</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'learning' && (
        <div className="space-y-6">
          <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs space-y-4">
            <h2 className="text-base font-extrabold text-slate-900">Assigned Homework & Study Resources</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                { title: 'Physics Optics Numerical Problems', class: 'Class 10-A', due: 'Tomorrow', subject: 'Science' },
                { title: 'Nepali Essay writing on Digital Nepal', class: 'Class 9-A', due: 'Falgun 28', subject: 'Nepali' }
              ].map((hw, i) => (
                <div key={i} className="p-4 rounded-xl border border-slate-200 bg-slate-50 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-emerald-700">{hw.subject}</span>
                    <span className="text-[10px] bg-amber-100 text-amber-800 px-2 py-0.5 rounded font-bold">Due: {hw.due}</span>
                  </div>
                  <h3 className="font-bold text-slate-900 text-sm">{hw.title}</h3>
                  <div className="text-xs text-slate-500">{hw.class}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

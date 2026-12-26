import React from 'react';
import { useSearchParams } from 'react-router-dom';
import { GraduationCap, Award, FileSpreadsheet, CheckCircle } from 'lucide-react';

export const ExamsManagement: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeTab = searchParams.get('tab') || 'schedule';

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 pb-4">
        <div>
          <h1 className="text-2xl font-black text-slate-900">Exams & Evaluation</h1>
          <p className="text-xs text-slate-500 mt-1">
            Features 16, 17, 18, 19, 20 & 21: Online Exams, Exam Timetable, Marks Entry, Exam Results, Report Cards & Grading System
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setSearchParams({ tab: 'schedule' })}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
              activeTab === 'schedule' ? 'bg-emerald-600 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            Exams & Schedule (#16,#17)
          </button>
          <button
            onClick={() => setSearchParams({ tab: 'results' })}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
              activeTab === 'results' ? 'bg-emerald-600 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            Marks & Results (#18,#19)
          </button>
          <button
            onClick={() => setSearchParams({ tab: 'reportcards' })}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
              activeTab === 'reportcards' ? 'bg-emerald-600 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            Report Cards & Grading (#20,#21)
          </button>
        </div>
      </div>

      {activeTab === 'schedule' && (
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs space-y-4">
          <h2 className="text-base font-extrabold text-slate-900">Terminal Examination Timetable 2081</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            {[
              { date: 'Chaitra 05, 2081', subject: 'Compulsory Mathematics', time: '11:00 AM - 02:00 PM', hall: 'Hall A' },
              { date: 'Chaitra 07, 2081', subject: 'Science & Environment', time: '11:00 AM - 02:00 PM', hall: 'Hall A' },
              { date: 'Chaitra 09, 2081', subject: 'English', time: '11:00 AM - 02:00 PM', hall: 'Hall B' }
            ].map((ex, i) => (
              <div key={i} className="p-4 rounded-xl border border-slate-200 bg-slate-50 space-y-1">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-emerald-700">{ex.date}</span>
                  <span className="px-2 py-0.5 rounded bg-slate-200 text-slate-800 font-bold">{ex.hall}</span>
                </div>
                <div className="font-black text-slate-900 text-sm">{ex.subject}</div>
                <div className="text-slate-500 text-[11px]">{ex.time}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'results' && (
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs space-y-4">
          <h2 className="text-base font-extrabold text-slate-900">Terminal Results & GPA Ranks</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-slate-500 font-bold uppercase text-[10px]">
                  <th className="p-3">Rank</th>
                  <th className="p-3">Student Name</th>
                  <th className="p-3">Class</th>
                  <th className="p-3">GPA</th>
                  <th className="p-3">Grade</th>
                  <th className="p-3">Result</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-medium">
                {[
                  { rank: 1, name: 'Emma Wilson', class: '10-A', gpa: '3.95', grade: 'A+', result: 'Passed' },
                  { rank: 2, name: 'Olivia Brown', class: '10-A', gpa: '3.88', grade: 'A+', result: 'Passed' },
                  { rank: 3, name: 'Sofia Rodriguez', class: '10-A', gpa: '3.75', grade: 'A', result: 'Passed' }
                ].map(r => (
                  <tr key={r.rank} className="hover:bg-slate-50">
                    <td className="p-3 font-bold text-slate-900">#{r.rank}</td>
                    <td className="p-3 font-bold text-slate-900">{r.name}</td>
                    <td className="p-3 text-slate-600">{r.class}</td>
                    <td className="p-3 font-bold text-emerald-600">{r.gpa}</td>
                    <td className="p-3 font-bold text-purple-700">{r.grade}</td>
                    <td className="p-3">
                      <span className="px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 font-bold text-[10px]">
                        {r.result}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === 'reportcards' && (
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs space-y-4">
          <h2 className="text-base font-extrabold text-slate-900">Printable Report Cards & Grading System Scale</h2>
          <div className="p-4 rounded-xl border border-emerald-200 bg-emerald-50 text-emerald-900 text-xs leading-relaxed">
            <span className="font-bold">Grading Rule Scale:</span> A+ (3.6 - 4.0 | Outstanding), A (3.2 - 3.6 | Excellent), B+ (2.8 - 3.2 | Very Good), B (2.4 - 2.8 | Good), C+ (2.0 - 2.4 | Satisfactory)
          </div>
          <button
            onClick={() => window.print()}
            className="py-2.5 px-4 rounded-lg bg-slate-900 text-white font-bold text-xs hover:bg-slate-800"
          >
            Print Sample Grade Sheet
          </button>
        </div>
      )}
    </div>
  );
};

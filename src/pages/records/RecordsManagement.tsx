import React from 'react';
import { useSearchParams } from 'react-router-dom';
import { FileText, QrCode, Shield, HeartPulse, Download, Printer } from 'lucide-react';

export const RecordsManagement: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeTab = searchParams.get('tab') || 'docs';

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 pb-4">
        <div>
          <h1 className="text-2xl font-black text-slate-900">Governance, Welfare & ID Cards</h1>
          <p className="text-xs text-slate-500 mt-1">
            Features 43, 44, 45, 46, 47, 48 & 49: Certificates, ID Cards, Document Vault, Complaints, Discipline, Health Records & Print Reports
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setSearchParams({ tab: 'docs' })}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
              activeTab === 'docs' ? 'bg-emerald-600 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            Certificates & ID Cards (#43,#44)
          </button>
          <button
            onClick={() => setSearchParams({ tab: 'welfare' })}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
              activeTab === 'welfare' ? 'bg-emerald-600 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            Feedback, Discipline & Health (#46,#47,#48)
          </button>
          <button
            onClick={() => setSearchParams({ tab: 'exports' })}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
              activeTab === 'exports' ? 'bg-emerald-600 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            Reports Export (#49)
          </button>
        </div>
      </div>

      {activeTab === 'docs' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* ID Card Generator */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-4">
            <h2 className="text-base font-extrabold text-slate-900">Student Smart QR ID Card Generator (#44)</h2>
            <div className="p-5 rounded-2xl bg-gradient-to-br from-slate-900 via-slate-800 to-emerald-950 text-white space-y-3 shadow-xl max-w-sm mx-auto">
              <div className="flex items-center justify-between border-b border-slate-700/60 pb-2">
                <span className="font-bold text-emerald-400 text-xs">EduManager Smart ID</span>
                <span className="text-[10px] text-slate-400">Class 10-A</span>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-full bg-emerald-600 text-white font-bold text-lg flex items-center justify-center border-2 border-emerald-400">
                  EW
                </div>
                <div>
                  <div className="font-bold text-sm text-white">Emma Wilson</div>
                  <div className="text-[11px] text-emerald-300 font-mono font-bold">STU001</div>
                  <div className="text-[10px] text-slate-400">Blood Group: O+</div>
                </div>
              </div>
              <div className="p-2 bg-white rounded-lg flex items-center justify-center">
                <div className="text-slate-900 font-mono text-[10px] font-bold tracking-widest text-center">
                  [ QR CODE: STU001-EMMA ]
                </div>
              </div>
            </div>
            <button onClick={() => window.print()} className="w-full py-2 bg-slate-900 text-white text-xs font-bold rounded-lg">
              Print Student ID Card
            </button>
          </div>

          {/* Certificate Generator */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-4">
            <h2 className="text-base font-extrabold text-slate-900">Character & Transfer Certificate (#43)</h2>
            <p className="text-xs text-slate-500 leading-relaxed">
              Official bilingual certificate generator for graduating students with QR verification stamp and principal seal.
            </p>
            <button onClick={() => window.print()} className="w-full py-2 bg-emerald-600 text-white text-xs font-bold rounded-lg">
              Generate Character Certificate
            </button>
          </div>
        </div>
      )}

      {activeTab === 'welfare' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs space-y-3">
            <h3 className="font-extrabold text-slate-900 text-sm">Complaints & Feedback (#46)</h3>
            <p className="text-xs text-slate-500">Anonymous parent suggestion box & grievance tracking system.</p>
          </div>

          <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs space-y-3">
            <h3 className="font-extrabold text-slate-900 text-sm">Discipline & Conduct Log (#47)</h3>
            <p className="text-xs text-slate-500">Student merit/demerit points, warnings & behavior rating scorecards.</p>
          </div>

          <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs space-y-3">
            <h3 className="font-extrabold text-slate-900 text-sm">Student Health Records (#48)</h3>
            <p className="text-xs text-slate-500">Medical emergency contact, allergies, vaccination history & infirmary visits.</p>
          </div>
        </div>
      )}

      {activeTab === 'exports' && (
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-4">
          <h2 className="text-base font-extrabold text-slate-900">Reports Download & Printing Center (#49)</h2>
          <div className="flex flex-wrap gap-3">
            <button onClick={() => window.print()} className="px-4 py-2 bg-emerald-600 text-white font-bold text-xs rounded-lg">
              Export Attendance Summary (PDF)
            </button>
            <button onClick={() => window.print()} className="px-4 py-2 bg-slate-900 text-white font-bold text-xs rounded-lg">
              Export Fee Defaulters List (Excel)
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

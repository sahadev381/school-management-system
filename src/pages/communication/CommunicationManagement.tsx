import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { MessageSquare, Bell, Calendar, UserCheck, Send, Database } from 'lucide-react';
import { Notice } from '../../types';
import { apiGet } from '../../lib/api';

export const CommunicationManagement: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeTab = searchParams.get('tab') || 'center';

  const [notices, setNotices] = useState<Notice[]>([]);

  useEffect(() => {
    apiGet<Notice[]>('/api/notices')
      .then(data => setNotices(Array.isArray(data) ? data : []))
      .catch(err => console.log('Notices fetch fallback:', err));
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 pb-4">
        <div>
          <h1 className="text-2xl font-black text-slate-900">Communication & Role Portals</h1>
          <p className="text-xs text-slate-500 mt-1">
            Features 33, 34, 35, 37, 38, 39 & 40: Notices, SMS Broadcast, Parent/Student/Teacher Portals & Events Calendar
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setSearchParams({ tab: 'center' })}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
              activeTab === 'center' ? 'bg-emerald-600 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            Notices & SMS (#37,#38,#39)
          </button>
          <button
            onClick={() => setSearchParams({ tab: 'portals' })}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
              activeTab === 'portals' ? 'bg-emerald-600 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            Role Portals (#33,#34,#35)
          </button>
          <button
            onClick={() => setSearchParams({ tab: 'calendar' })}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
              activeTab === 'calendar' ? 'bg-emerald-600 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            Events Calendar (#40)
          </button>
        </div>
      </div>

      {activeTab === 'center' && (
        <div className="space-y-6">
          <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs space-y-4">
            <h2 className="text-base font-extrabold text-slate-900">School Notices & Announcements</h2>
            <div className="space-y-3">
              {notices.map(n => (
                <div key={n.id} className="p-4 rounded-xl border border-slate-200 bg-slate-50 space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-emerald-700">{n.category}</span>
                    <span className="text-[10px] text-slate-400">{n.publish_date}</span>
                  </div>
                  <h3 className="font-bold text-slate-900 text-sm">{n.title}</h3>
                  <p className="text-xs text-slate-600">{n.content}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {activeTab === 'portals' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs space-y-3">
            <h3 className="font-extrabold text-slate-900 text-sm">Parent Portal (#33)</h3>
            <p className="text-xs text-slate-500">Track child daily attendance, term results & pay fee bills online.</p>
          </div>

          <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs space-y-3">
            <h3 className="font-extrabold text-slate-900 text-sm">Student Portal (#34)</h3>
            <p className="text-xs text-slate-500">View daily class routine, homework assignments & online exam quizzes.</p>
          </div>

          <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs space-y-3">
            <h3 className="font-extrabold text-slate-900 text-sm">Teacher Portal (#35)</h3>
            <p className="text-xs text-slate-500">Mark student attendance, enter term marks & upload study notes.</p>
          </div>
        </div>
      )}

      {activeTab === 'calendar' && (
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs space-y-4">
          <h2 className="text-base font-extrabold text-slate-900">Academic & Events Calendar 2081</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
            {[
              { title: 'Annual Sports Day 2081', date: 'Falgun 24 - 26, 2081', type: 'Event' },
              { title: 'Ghode Jatra Holiday', date: 'Chaitra 14, 2081', type: 'Holiday' },
              { title: 'Terminal Exam Starts', date: 'Chaitra 05, 2081', type: 'Academic' }
            ].map((ev, idx) => (
              <div key={idx} className="p-4 rounded-xl border border-slate-200 bg-slate-50 space-y-1">
                <span className="text-[10px] font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded">{ev.type}</span>
                <div className="font-bold text-slate-900 text-sm mt-1">{ev.title}</div>
                <div className="text-slate-500">{ev.date}</div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

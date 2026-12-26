import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { BookOpen, Bus, Home, Database } from 'lucide-react';
import { Book } from '../../types';
import { apiGet } from '../../lib/api';

export const OperationsManagement: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeTab = searchParams.get('tab') || 'library';

  const [books, setBooks] = useState<Book[]>([]);

  useEffect(() => {
    apiGet<Book[]>('/api/books')
      .then(data => setBooks(Array.isArray(data) ? data : []))
      .catch(err => console.log('Book fetch fallback:', err));
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 pb-4">
        <div>
          <h1 className="text-2xl font-black text-slate-900">School Operations</h1>
          <p className="text-xs text-slate-500 mt-1">
            Features 29, 30, 31 & 32: Library Catalog, Book Circulation, Transport Routes & Hostel Dormitories
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setSearchParams({ tab: 'library' })}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
              activeTab === 'library' ? 'bg-emerald-600 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            Library & Circulation (#29,#30)
          </button>
          <button
            onClick={() => setSearchParams({ tab: 'transport' })}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
              activeTab === 'transport' ? 'bg-emerald-600 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            Transport & Routes (#31)
          </button>
          <button
            onClick={() => setSearchParams({ tab: 'hostel' })}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
              activeTab === 'hostel' ? 'bg-emerald-600 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            Hostel Management (#32)
          </button>
        </div>
      </div>

      {activeTab === 'library' && (
        <div className="space-y-4">
          <div className="bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-slate-500 font-bold uppercase text-[10px]">
                  <th className="p-3">Book Code</th>
                  <th className="p-3">Title</th>
                  <th className="p-3">Author</th>
                  <th className="p-3">Category</th>
                  <th className="p-3">Available Copies</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-medium">
                {books.map(b => (
                  <tr key={b.id} className="hover:bg-slate-50">
                    <td className="p-3 font-mono font-bold text-emerald-700">{b.book_code}</td>
                    <td className="p-3 font-bold text-slate-900">{b.title}</td>
                    <td className="p-3 text-slate-600">{b.author}</td>
                    <td className="p-3 text-slate-600">{b.category}</td>
                    <td className="p-3 font-bold text-emerald-600">{b.available_copies} / {b.total_copies}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === 'transport' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            { route: 'Route #1: Kalanki — New Road — Campus', bus: 'BA 2 KHA 4512', driver: 'Ram Bahadur', phone: '9841112233' },
            { route: 'Route #2: Lagankhel — Pulchowk — Campus', bus: 'BA 3 KHA 9821', driver: 'Shyam Kumar', phone: '9841114455' }
          ].map((r, i) => (
            <div key={i} className="p-5 bg-white rounded-xl border border-slate-200 shadow-xs space-y-2">
              <div className="font-bold text-slate-900 text-sm">{r.route}</div>
              <div className="text-xs text-slate-500">Bus No: {r.bus} | Driver: {r.driver} ({r.phone})</div>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'hostel' && (
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs space-y-3">
          <h2 className="font-black text-slate-900 text-base">Hostel Dormitory Allocation</h2>
          <p className="text-xs text-slate-500">Total Capacity: 60 Beds | Currently Allocated: 42 Beds (Boys & Girls Blocks)</p>
        </div>
      )}
    </div>
  );
};

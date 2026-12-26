import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, Plus, Filter, UserCheck, ShieldCheck, Edit, Trash2, Database, AlertCircle } from 'lucide-react';
import { Student, AdmissionApplication } from '../../types';

export const StudentManagement: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeTab = searchParams.get('tab') || 'directory';

  const [students, setStudents] = useState<Student[]>([]);
  const [admissions, setAdmissions] = useState<AdmissionApplication[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedClass, setSelectedClass] = useState('all');
  const [selectedStatus, setSelectedStatus] = useState('all');

  // Modal states for registration
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [newStudent, setNewStudent] = useState({
    name: '',
    class_name: '10-A',
    roll_no: '',
    guardian: '',
    phone: '',
    blood_group: 'O+',
    address: 'Kathmandu'
  });

  const fetchStudents = async () => {
    try {
      const res = await fetch('/api/students');
      if (res.ok) {
        const data = await res.json();
        setStudents(data);
      }
    } catch (err) {
      console.log('Using local fallback for students:', err);
    } finally {
      setLoading(false);
    }
  };

  const fetchAdmissions = async () => {
    try {
      const res = await fetch('/api/admissions');
      if (res.ok) {
        const data = await res.json();
        setAdmissions(data);
      }
    } catch (err) {
      console.log('Using local fallback for admissions:', err);
    }
  };

  useEffect(() => {
    fetchStudents();
    fetchAdmissions();
  }, []);

  const handleAddStudent = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newStudent.name || !newStudent.roll_no) return;

    try {
      const res = await fetch('/api/students', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...newStudent,
          student_id: `STU${Math.floor(100 + Math.random() * 900)}`,
          status: 'Active',
          attendance_rate: 96.5,
          section: 'A'
        })
      });

      if (res.ok) {
        fetchStudents();
        setIsAddModalOpen(false);
        setNewStudent({ name: '', class_name: '10-A', roll_no: '', guardian: '', phone: '', blood_group: 'O+', address: 'Kathmandu' });
      }
    } catch (err) {
      alert('Error adding student to database');
    }
  };

  const handleDeleteStudent = async (id: string) => {
    if (!confirm('Are you sure you want to delete this student record?')) return;
    try {
      await fetch('/api/students', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id })
      });
      fetchStudents();
    } catch (err) {
      alert('Failed to delete student record');
    }
  };

  const filteredStudents = students.filter(s => {
    const matchesQuery = s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         s.student_id.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         s.guardian.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesClass = selectedClass === 'all' || s.class_name === selectedClass;
    const matchesStatus = selectedStatus === 'all' || s.status === selectedStatus;
    return matchesQuery && matchesClass && matchesStatus;
  });

  return (
    <div className="space-y-6">
      {/* Header & Sub-tabs */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-black text-slate-900">Student Management</h1>
            <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-100 text-emerald-800 border border-emerald-200 flex items-center gap-1">
              <Database className="w-3 h-3 text-emerald-600" /> Supabase DB Backed
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Features 2, 3, 4, 5 & 6: Registration, Profiles, Search & Filter, Admission Pipeline, Classes & Sections
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setSearchParams({ tab: 'directory' })}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
              activeTab === 'directory' ? 'bg-emerald-600 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            Directory & Profiles (#2,#3,#4)
          </button>
          <button
            onClick={() => setSearchParams({ tab: 'admissions' })}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
              activeTab === 'admissions' ? 'bg-emerald-600 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            Admission Pipeline (#5)
          </button>
          <button
            onClick={() => setSearchParams({ tab: 'classes' })}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
              activeTab === 'classes' ? 'bg-emerald-600 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            Classes & Sections (#6)
          </button>
        </div>
      </div>

      {/* Tab 1: Directory & Profiles */}
      {activeTab === 'directory' && (
        <div className="space-y-4">
          {/* Controls Bar */}
          <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs flex flex-col md:flex-row gap-3 items-center justify-between">
            <div className="flex flex-1 flex-wrap items-center gap-3 w-full md:w-auto">
              <div className="relative flex-1 min-w-[200px]">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  placeholder="Filter by name, ID, guardian..."
                  className="w-full pl-9 pr-3 py-1.5 bg-slate-50 border border-slate-300 rounded-lg text-xs focus:outline-none focus:border-emerald-500 font-medium"
                />
              </div>

              <select
                value={selectedClass}
                onChange={e => setSelectedClass(e.target.value)}
                className="text-xs bg-slate-50 border border-slate-300 rounded-lg px-3 py-1.5 font-medium"
              >
                <option value="all">All Classes</option>
                <option value="10-A">Class 10-A</option>
                <option value="10-B">Class 10-B</option>
                <option value="9-A">Class 9-A</option>
                <option value="9-B">Class 9-B</option>
                <option value="8-A">Class 8-A</option>
              </select>

              <select
                value={selectedStatus}
                onChange={e => setSelectedStatus(e.target.value)}
                className="text-xs bg-slate-50 border border-slate-300 rounded-lg px-3 py-1.5 font-medium"
              >
                <option value="all">All Statuses</option>
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
                <option value="Graduated">Graduated</option>
              </select>
            </div>

            <button
              onClick={() => setIsAddModalOpen(true)}
              className="py-2 px-4 rounded-lg bg-emerald-600 text-white font-bold text-xs hover:bg-emerald-700 transition flex items-center gap-1.5 w-full md:w-auto justify-center"
            >
              <Plus className="w-4 h-4" /> Register New Student
            </button>
          </div>

          {/* Student Table */}
          <div className="bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 text-slate-500 font-bold uppercase tracking-wider text-[10px]">
                    <th className="p-3">Student ID</th>
                    <th className="p-3">Student Name</th>
                    <th className="p-3">Class & Roll</th>
                    <th className="p-3">Guardian & Contact</th>
                    <th className="p-3">Blood Group</th>
                    <th className="p-3">Attendance %</th>
                    <th className="p-3">Status</th>
                    <th className="p-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 font-medium text-slate-700">
                  {loading ? (
                    <tr>
                      <td colSpan={8} className="p-8 text-center text-slate-400">Loading student directory...</td>
                    </tr>
                  ) : filteredStudents.length === 0 ? (
                    <tr>
                      <td colSpan={8} className="p-8 text-center text-slate-400">No students match the criteria.</td>
                    </tr>
                  ) : (
                    filteredStudents.map(s => (
                      <tr key={s.id} className="hover:bg-slate-50/80 transition">
                        <td className="p-3 font-mono text-emerald-700 font-bold">{s.student_id}</td>
                        <td className="p-3">
                          <div className="font-bold text-slate-900">{s.name}</div>
                          <div className="text-[10px] text-slate-400">{s.address}</div>
                        </td>
                        <td className="p-3 font-bold text-slate-800">{s.class_name} (Roll #{s.roll_no})</td>
                        <td className="p-3">
                          <div>{s.guardian}</div>
                          <div className="text-[10px] text-slate-400">{s.phone}</div>
                        </td>
                        <td className="p-3">
                          <span className="px-2 py-0.5 rounded text-[10px] bg-red-50 text-red-700 font-bold border border-red-200">
                            {s.blood_group}
                          </span>
                        </td>
                        <td className="p-3 font-bold text-emerald-600">{s.attendance_rate}%</td>
                        <td className="p-3">
                          <span className="px-2 py-0.5 rounded text-[10px] bg-emerald-100 text-emerald-800 font-bold">
                            {s.status}
                          </span>
                        </td>
                        <td className="p-3 text-right space-x-1">
                          <button
                            onClick={() => handleDeleteStudent(s.id)}
                            className="p-1.5 text-slate-400 hover:text-red-600 rounded transition"
                            title="Delete Student"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: Admission Management */}
      {activeTab === 'admissions' && (
        <div className="space-y-4">
          <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs space-y-4">
            <h2 className="text-base font-extrabold text-slate-900">Admission Pipeline Stages</h2>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              {['Applied', 'Verified', 'Assessment', 'Offered'].map(stage => {
                const count = admissions.filter(a => a.stage === stage).length;
                return (
                  <div key={stage} className="p-4 rounded-xl border border-slate-200 bg-slate-50 space-y-1">
                    <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">{stage}</div>
                    <div className="text-2xl font-black text-slate-900">{count} Applications</div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-slate-500 font-bold uppercase tracking-wider text-[10px]">
                  <th className="p-3">App ID</th>
                  <th className="p-3">Applicant Name</th>
                  <th className="p-3">Grade Applying</th>
                  <th className="p-3">Guardian & Contact</th>
                  <th className="p-3">Stage</th>
                  <th className="p-3">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-medium">
                {admissions.map(a => (
                  <tr key={a.id} className="hover:bg-slate-50">
                    <td className="p-3 font-mono font-bold text-indigo-600">{a.id}</td>
                    <td className="p-3 font-bold text-slate-900">{a.applicant_name}</td>
                    <td className="p-3 text-slate-800">{a.grade_applying}</td>
                    <td className="p-3">
                      <div>{a.guardian_name}</div>
                      <div className="text-[10px] text-slate-400">{a.phone}</div>
                    </td>
                    <td className="p-3">
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-purple-100 text-purple-800 border border-purple-200">
                        {a.stage}
                      </span>
                    </td>
                    <td className="p-3 text-slate-500">{a.submitted_date}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Tab 3: Classes & Sections */}
      {activeTab === 'classes' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { name: '10-A', teacher: 'Dr. Sarah Mitchell', room: 'A-301', capacity: 32, count: 28 },
            { name: '10-B', teacher: 'David Kim', room: 'A-302', capacity: 30, count: 27 },
            { name: '9-A', teacher: 'Robert Chen', room: 'B-201', capacity: 35, count: 31 },
            { name: '9-B', teacher: 'Asha Sharma', room: 'B-202', capacity: 34, count: 29 },
            { name: '8-A', teacher: 'Meera Koirala', room: 'C-105', capacity: 36, count: 33 }
          ].map(c => (
            <div key={c.name} className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-lg font-black text-slate-900">Class {c.name}</span>
                <span className="px-2 py-0.5 text-[10px] font-bold bg-emerald-100 text-emerald-800 rounded">
                  Room {c.room}
                </span>
              </div>
              <div className="text-xs text-slate-600 space-y-1">
                <div>Class Teacher: <span className="font-bold text-slate-900">{c.teacher}</span></div>
                <div>Enrolled: <span className="font-bold text-emerald-600">{c.count}</span> / {c.capacity} Max</div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Registration Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 space-y-4 shadow-2xl border border-slate-200">
            <h3 className="text-lg font-black text-slate-900">Register New Student</h3>
            <form onSubmit={handleAddStudent} className="space-y-3 text-xs">
              <div>
                <label className="block text-slate-600 font-bold mb-1">Full Student Name</label>
                <input
                  type="text"
                  required
                  value={newStudent.name}
                  onChange={e => setNewStudent({ ...newStudent, name: e.target.value })}
                  placeholder="e.g. Aarav Sharma"
                  className="w-full p-2 border border-slate-300 rounded-lg focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-600 font-bold mb-1">Class</label>
                  <select
                    value={newStudent.class_name}
                    onChange={e => setNewStudent({ ...newStudent, class_name: e.target.value })}
                    className="w-full p-2 border border-slate-300 rounded-lg"
                  >
                    <option value="10-A">10-A</option>
                    <option value="10-B">10-B</option>
                    <option value="9-A">9-A</option>
                    <option value="9-B">9-B</option>
                    <option value="8-A">8-A</option>
                  </select>
                </div>
                <div>
                  <label className="block text-slate-600 font-bold mb-1">Roll No</label>
                  <input
                    type="text"
                    required
                    value={newStudent.roll_no}
                    onChange={e => setNewStudent({ ...newStudent, roll_no: e.target.value })}
                    placeholder="e.g. 07"
                    className="w-full p-2 border border-slate-300 rounded-lg"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-600 font-bold mb-1">Guardian Name</label>
                  <input
                    type="text"
                    required
                    value={newStudent.guardian}
                    onChange={e => setNewStudent({ ...newStudent, guardian: e.target.value })}
                    placeholder="Guardian Name"
                    className="w-full p-2 border border-slate-300 rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-slate-600 font-bold mb-1">Phone Number</label>
                  <input
                    type="text"
                    required
                    value={newStudent.phone}
                    onChange={e => setNewStudent({ ...newStudent, phone: e.target.value })}
                    placeholder="98XXXXXXXX"
                    className="w-full p-2 border border-slate-300 rounded-lg"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-4 py-2 rounded-lg bg-slate-100 text-slate-600 font-bold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-lg bg-emerald-600 text-white font-bold hover:bg-emerald-700"
                >
                  Save to Supabase DB
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

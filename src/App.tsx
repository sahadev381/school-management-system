import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { GlobalSearchModal } from './components/GlobalSearchModal';
import { handleGoogleRedirect } from './lib/googleAuth';

// Pages
import { AuthPage } from './pages/AuthPage';
import { DashboardPage } from './pages/Dashboard';
import { StudentManagement } from './pages/students/StudentManagement';
import { AttendanceManagement } from './pages/attendance/AttendanceManagement';
import { AcademicsManagement } from './pages/academics/AcademicsManagement';
import { ExamsManagement } from './pages/exams/ExamsManagement';
import { FinanceManagement } from './pages/finance/FinanceManagement';
import { OperationsManagement } from './pages/operations/OperationsManagement';
import { CommunicationManagement } from './pages/communication/CommunicationManagement';
import { RecordsManagement } from './pages/records/RecordsManagement';
import { SystemManagement } from './pages/system/SystemManagement';
import { SchoolWebsite } from './pages/website/SchoolWebsite';
import { VisualWebsiteBuilder } from './pages/website/VisualWebsiteBuilder';

handleGoogleRedirect();

function MainLayout({ children }: { children: React.ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [campus, setCampus] = useState('main');
  const location = useLocation();

  // Keyboard shortcut for ⌘K search
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen(prev => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Compute breadcrumb info
  const path = location.pathname;
  let groupName = 'Dashboard';
  let currentName = 'Admin Executive Dashboard';

  if (path.includes('students')) {
    groupName = 'Student Management';
    currentName = 'Directory, Profiles & Admissions';
  } else if (path.includes('attendance')) {
    groupName = 'Attendance & QR';
    currentName = 'Student Register & Camera QR Scanner';
  } else if (path.includes('academics')) {
    groupName = 'Academics';
    currentName = 'Subjects & Timetables';
  } else if (path.includes('exams')) {
    groupName = 'Exams';
    currentName = 'Exams, Results & Grading';
  } else if (path.includes('finance')) {
    groupName = 'Finance';
    currentName = 'Fees, Receipts & Dues';
  } else if (path.includes('operations')) {
    groupName = 'Operations';
    currentName = 'Library, Transport & Hostel';
  } else if (path.includes('communication')) {
    groupName = 'Portals';
    currentName = 'Notices & Role Portals';
  } else if (path.includes('records')) {
    groupName = 'Governance';
    currentName = 'ID Cards & Certificates';
  } else if (path.includes('system')) {
    groupName = 'Staff & System';
    currentName = 'Teacher Profiles & Data Backup';
  } else if (path.includes('website-builder')) {
    groupName = 'Website Builder';
    currentName = 'Visual School Website Builder';
  }

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col font-sans text-slate-800 antialiased">
      <Sidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />

      <div className="lg:pl-72 flex-1 flex flex-col min-w-0">
        <Header
          breadcrumbGroup={groupName}
          breadcrumbCurrent={currentName}
          onOpenSearch={() => setSearchOpen(true)}
          campus={campus}
          setCampus={setCampus}
        />

        <main className="flex-1 p-4 md:p-6 max-w-7xl w-full mx-auto">
          {children}
        </main>

        <footer className="px-6 py-4 border-t border-slate-200 bg-white text-xs text-slate-500 flex flex-col sm:flex-row items-center justify-between gap-2">
          <div>© 2026 EduManager Pro · नेपाल डिजिटल शिक्षा · 50 Features Suite</div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
            <span className="font-bold text-slate-700">Supabase Connected · 50 Modules Categorized</span>
          </div>
        </footer>
      </div>

      <GlobalSearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
    </div>
  );
}

export function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<AuthPage />} />
          <Route path="/website" element={<SchoolWebsite />} />

          {/* Protected Main Workspace Routes */}
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <MainLayout><DashboardPage /></MainLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/students"
            element={
              <ProtectedRoute>
                <MainLayout><StudentManagement /></MainLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/attendance"
            element={
              <ProtectedRoute>
                <MainLayout><AttendanceManagement /></MainLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/academics"
            element={
              <ProtectedRoute>
                <MainLayout><AcademicsManagement /></MainLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/exams"
            element={
              <ProtectedRoute>
                <MainLayout><ExamsManagement /></MainLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/finance"
            element={
              <ProtectedRoute>
                <MainLayout><FinanceManagement /></MainLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/operations"
            element={
              <ProtectedRoute>
                <MainLayout><OperationsManagement /></MainLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/communication"
            element={
              <ProtectedRoute>
                <MainLayout><CommunicationManagement /></MainLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/records"
            element={
              <ProtectedRoute>
                <MainLayout><RecordsManagement /></MainLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/system"
            element={
              <ProtectedRoute>
                <MainLayout><SystemManagement /></MainLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/website-builder"
            element={
              <ProtectedRoute>
                <MainLayout><VisualWebsiteBuilder /></MainLayout>
              </ProtectedRoute>
            }
          />

          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;

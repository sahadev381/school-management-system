import React, { useState, useEffect, Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { GlobalSearchModal } from './components/GlobalSearchModal';
import { DemoBanner } from './components/DemoBanner';
import { handleGoogleRedirect } from './lib/googleAuth';
import { breadcrumbFor, navItemFor } from './lib/navigation';

// Pages — public paths stay eager (first paint); the protected admin
// workspace loads lazily per route so /login and /website visitors
// don't download the whole suite.
import { AuthPage } from './pages/AuthPage';
import { SchoolWebsite } from './pages/website/SchoolWebsite';
const DashboardPage = lazy(() => import('./pages/Dashboard').then(m => ({ default: m.DashboardPage })));
const StudentManagement = lazy(() => import('./pages/students/StudentManagement').then(m => ({ default: m.StudentManagement })));
const AttendanceManagement = lazy(() => import('./pages/attendance/AttendanceManagement').then(m => ({ default: m.AttendanceManagement })));
const AcademicsManagement = lazy(() => import('./pages/academics/AcademicsManagement').then(m => ({ default: m.AcademicsManagement })));
const ExamsManagement = lazy(() => import('./pages/exams/ExamsManagement').then(m => ({ default: m.ExamsManagement })));
const FinanceManagement = lazy(() => import('./pages/finance/FinanceManagement').then(m => ({ default: m.FinanceManagement })));
const OperationsManagement = lazy(() => import('./pages/operations/OperationsManagement').then(m => ({ default: m.OperationsManagement })));
const CommunicationManagement = lazy(() => import('./pages/communication/CommunicationManagement').then(m => ({ default: m.CommunicationManagement })));
const RecordsManagement = lazy(() => import('./pages/records/RecordsManagement').then(m => ({ default: m.RecordsManagement })));
const SystemManagement = lazy(() => import('./pages/system/SystemManagement').then(m => ({ default: m.SystemManagement })));
const VisualWebsiteBuilder = lazy(() => import('./pages/website/VisualWebsiteBuilder').then(m => ({ default: m.VisualWebsiteBuilder })));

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

  // Breadcrumb + demo labelling both come from the single navigation
  // module (src/lib/navigation.ts) so they can never drift apart.
  const path = location.pathname;
  const { group: groupName, current: currentName } = breadcrumbFor(path);
  const tab = new URLSearchParams(location.search).get('tab');
  const navStatus = navItemFor(path, tab)?.status;

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col font-sans text-slate-800 antialiased">
      <Sidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />

      <div className="lg:pl-72 flex-1 flex flex-col min-w-0">
        <Header
          breadcrumbGroup={groupName}
          breadcrumbCurrent={currentName}
          onOpenSidebar={() => setSidebarOpen(true)}
          onOpenSearch={() => setSearchOpen(true)}
          campus={campus}
          setCampus={setCampus}
        />

        <main className="flex-1 p-4 md:p-6 max-w-7xl w-full mx-auto">
          {navStatus && navStatus !== 'real' && <DemoBanner status={navStatus} />}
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
        <Suspense fallback={<div className="min-h-screen flex items-center justify-center bg-slate-100 text-sm font-semibold text-slate-500">Loading…</div>}>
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
        </Suspense>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;

import React from 'react';
import {
  BookOpen,
  ClipboardCheck,
  Compass,
  Globe,
  HelpCircle,
  LogIn,
  LogOut,
  Moon,
  Shield,
  Sun,
  UserCheck,
  Volume2,
  VolumeX,
  WifiOff,
} from 'lucide-react';
import { AppTab } from './types/course';
import { COURSE_INFO } from './data/courseMeta';
import { AppProvider, useApp } from './context/AppContext';
import { useOnlineStatus } from './hooks/usePWAInstall';
import { ErrorBoundary } from './components/ErrorBoundary';
import { World3DView } from './components/World3DView';
import { LearnWorkspace } from './components/LearnWorkspace';
import { QuizView } from './components/QuizView';
import { RecordView } from './components/RecordView';
import { LecturerView } from './components/LecturerView';
import { RumusDrawer } from './components/RumusDrawer';
import { PanduanGuruModal } from './components/PanduanGuruModal';
import { PWAInstallButton } from './components/PWAInstallButton';

interface NavItem {
  id: AppTab;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}

const AppShell: React.FC = () => {
  const {
    user,
    isAdmin,
    activeTab,
    setActiveTab,
    darkMode,
    toggleDarkMode,
    largeText,
    toggleLargeText,
    soundEnabled,
    toggleSound,
    setRumusOpen,
    setPanduanOpen,
    signInGoogle,
    signOutUser,
    toast,
  } = useApp();

  const isOnline = useOnlineStatus();

  const navItems: NavItem[] = [
    { id: 'world', label: 'Dunia 3D', icon: Globe },
    { id: 'learn', label: 'Belajar', icon: Compass },
    { id: 'quiz', label: 'Kuiz', icon: ClipboardCheck },
    { id: 'record', label: 'Rekod', icon: UserCheck },
    ...(isAdmin ? [{ id: 'lecturer' as AppTab, label: 'Pensyarah', icon: Shield }] : []),
  ];

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100">
      {/* Sticky Top Header */}
      <header className="no-print sticky top-0 z-40 border-b border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-slate-900/95 backdrop-blur-sm pt-safe">
        <div className="max-w-7xl mx-auto px-3 sm:px-4 h-16 flex items-center justify-between gap-2">
          {/* Brand */}
          <button
            type="button"
            onClick={() => setActiveTab('world')}
            className="flex items-center gap-2.5 min-w-0 shrink-0 cursor-pointer"
          >
            <div className="w-9 h-9 rounded-xl bg-blue-600 text-white font-bold text-lg flex items-center justify-center shrink-0">
              ∑
            </div>
            <div className="text-left min-w-0">
              <p className="text-sm sm:text-base font-extrabold leading-tight whitespace-nowrap text-slate-900 dark:text-slate-100">
                {COURSE_INFO.appName}
              </p>
              <p className="hidden sm:block text-[11px] font-medium text-slate-500 dark:text-slate-400 leading-tight whitespace-nowrap">
                {COURSE_INFO.code}
              </p>
            </div>
          </button>

          {/* Desktop Navigation Tabs */}
          <nav className="hidden md:flex items-center gap-1" aria-label="Navigasi utama">
            {navItems.map(({ id, label, icon: Icon }) => {
              const active = activeTab === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setActiveTab(id)}
                  className={`min-h-[40px] px-3 rounded-xl text-xs font-semibold flex items-center gap-1.5 whitespace-nowrap shrink-0 transition cursor-pointer ${
                    active
                      ? 'bg-blue-600 text-white'
                      : 'text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{label}</span>
                </button>
              );
            })}
          </nav>

          {/* Right controls */}
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => setPanduanOpen(true)}
              className="min-h-[40px] px-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer"
              title="Panduan Guru & Pelajar"
            >
              <HelpCircle className="w-4 h-4" />
              <span className="hidden lg:inline">Panduan</span>
            </button>

            <button
              type="button"
              onClick={() => setRumusOpen(true)}
              className="min-h-[40px] px-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer"
              title="Rumus, Kamus, Kalkulator & Sifir"
            >
              <BookOpen className="w-4 h-4" />
              <span className="hidden sm:inline">Rumus</span>
            </button>

            <PWAInstallButton />

            <button
              type="button"
              onClick={toggleLargeText}
              aria-pressed={largeText}
              title="Tukar saiz teks besar"
              className={`hidden sm:flex min-h-[40px] px-2.5 rounded-xl border text-xs font-bold items-center whitespace-nowrap shrink-0 cursor-pointer ${
                largeText
                  ? 'border-blue-600 bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300'
                  : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              Aa
            </button>

            <button
              type="button"
              onClick={toggleSound}
              aria-label={soundEnabled ? 'Senyapkan bunyi' : 'Aktifkan bunyi'}
              title={soundEnabled ? 'Bunyi aktif' : 'Bunyi dimatikan'}
              className="hidden sm:flex min-h-[40px] min-w-[40px] rounded-xl border border-slate-200 dark:border-slate-700 items-center justify-center text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 shrink-0 cursor-pointer"
            >
              {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
            </button>

            <button
              type="button"
              onClick={toggleDarkMode}
              aria-label={darkMode ? 'Tukar ke mod cerah' : 'Tukar ke mod gelap'}
              title={darkMode ? 'Mod cerah' : 'Mod gelap'}
              className="min-h-[40px] min-w-[40px] rounded-xl border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 shrink-0 cursor-pointer"
            >
              {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            {user ? (
              <button
                type="button"
                onClick={() => void signOutUser()}
                title={`Log keluar (${user.email || 'Akaun Google'})`}
                className="min-h-[40px] px-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-xs font-semibold text-slate-800 dark:text-slate-100 flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <LogOut className="w-4 h-4" />
                <span className="hidden lg:inline">Keluar</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => void signInGoogle()}
                className="min-h-[40px] px-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <LogIn className="w-4 h-4" />
                <span>Masuk</span>
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Offline Banner */}
      {!isOnline && (
        <div
          role="status"
          className="no-print bg-amber-100 dark:bg-amber-950/70 border-b border-amber-300 dark:border-amber-800 px-4 py-2 text-xs font-semibold text-amber-900 dark:text-amber-200 flex items-center justify-center gap-2"
        >
          <WifiOff className="w-4 h-4 shrink-0" />
          Mod luar talian — nota dan latihan masih boleh dibuka. Perubahan disegerakkan bila sambungan pulih.
        </div>
      )}

      {/* Main Content */}
      <main className="flex-1 min-h-0">
        {activeTab === 'world' && <World3DView />}
        {activeTab === 'learn' && <LearnWorkspace />}
        {activeTab === 'quiz' && <QuizView />}
        {activeTab === 'record' && <RecordView />}
        {activeTab === 'lecturer' && isAdmin && <LecturerView />}
      </main>

      {/* Mobile Bottom Navigation Bar */}
      <nav
        aria-label="Navigasi bawah mudah alih"
        className="no-print md:hidden fixed bottom-0 inset-x-0 z-40 border-t border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-slate-900/95 backdrop-blur-sm pb-safe"
      >
        <div
          className="grid h-16"
          style={{ gridTemplateColumns: `repeat(${navItems.length}, minmax(0, 1fr))` }}
        >
          {navItems.map(({ id, label, icon: Icon }) => {
            const active = activeTab === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => setActiveTab(id)}
                className={`min-h-[44px] flex flex-col items-center justify-center gap-0.5 text-[11px] font-semibold transition cursor-pointer ${
                  active
                    ? 'text-blue-600 dark:text-blue-400'
                    : 'text-slate-500 dark:text-slate-400'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="truncate">{label}</span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* Global Drawers & Single-Mount Modals */}
      <RumusDrawer />
      <PanduanGuruModal />

      {/* Toast Banner */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="no-print fixed bottom-20 md:bottom-6 left-1/2 -translate-x-1/2 z-50 max-w-[92vw] rounded-xl bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 px-4 py-2.5 text-xs font-semibold shadow-lg text-center"
        >
          {toast}
        </div>
      )}
    </div>
  );
};

export const App: React.FC = () => {
  return (
    <ErrorBoundary>
      <AppProvider>
        <AppShell />
      </AppProvider>
    </ErrorBoundary>
  );
};

export default App;

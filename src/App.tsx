import React, { useEffect } from 'react';
import { PulseProvider, usePulse } from './context/PulseContext';
import { Header } from './components/Header';
import { ComprehensionMeter } from './components/ComprehensionMeter';
import { InstructorPanel } from './components/InstructorPanel';
import { StudentPanel } from './components/StudentPanel';
import { DoubtsQueue } from './components/DoubtsQueue';

const MainLayout: React.FC = () => {
  const { role, setRole, loading, error } = usePulse();

  const isStudentLink =
    new URLSearchParams(window.location.search).get('role') === 'student';

  useEffect(() => {
    if (isStudentLink && role !== 'student' && setRole) {
      setRole('student');
    }
  }, [isStudentLink, role, setRole]);

  const effectiveRole = isStudentLink ? 'student' : role;

  return (
    <div
      data-testid="app-shell"
      className="min-h-screen bg-ombre-light dark:bg-ombre-dark text-zinc-900 dark:text-zinc-100 transition-colors duration-300"
    >
      <div data-testid="layout-container" className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
        <Header />

        {(loading || error) && (
          <div
            data-testid="status-banner"
            role="status"
            aria-live="polite"
            className="mb-6 p-4 rounded-xl border border-zinc-300 dark:border-zinc-800 bg-white/70 dark:bg-zinc-900/70 text-xs font-mono"
          >
            {error || 'Loading live classroom telemetry...'}
          </div>
        )}

        <main data-testid="main-content">
          <ComprehensionMeter />

          <div
            data-testid="role-panels-grid"
            className={`grid gap-6 ${effectiveRole === 'both' ? 'md:grid-cols-2' : 'grid-cols-1'}`}
          >
            {!isStudentLink && (effectiveRole === 'both' || effectiveRole === 'instructor') && (
              <InstructorPanel />
            )}
            {(isStudentLink || effectiveRole === 'both' || effectiveRole === 'student') && (
              <StudentPanel />
            )}
          </div>

          <DoubtsQueue />
        </main>
      </div>
    </div>
  );
};

export default function App() {
  return (
    <PulseProvider>
      <MainLayout />
    </PulseProvider>
  );
}


import React from 'react';
import { usePulse } from '../context/PulseContext';
import { ViewRole } from '../types/pulse';

export const Header: React.FC = () => {
  const { theme, toggleTheme, role, setRole } = usePulse();

  const tabs: { id: ViewRole; label: string }[] = [
    { id: 'both', label: 'Split View' },
    { id: 'instructor', label: 'Instructor' },
    { id: 'student', label: 'Student' },
  ];

  const isStudentLink =
    new URLSearchParams(window.location.search).get('role') === 'student';

  return (
    <header
      data-testid="top-header"
      className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-6 mb-8 border-b border-zinc-300 dark:border-zinc-800"
    >
      <div data-testid="brand-section">
        <div data-testid="brand-title-row" className="flex items-center gap-2.5">
          <span
            data-testid="live-status-dot"
            aria-hidden="true"
            className="h-3 w-3 rounded-full bg-zinc-900 dark:bg-white animate-pulse"
          />
          <h1 data-testid="app-heading" className="text-2xl font-extrabold tracking-tight">
            ConceptPulse
          </h1>
          <span
            data-testid="app-version-badge"
            className="text-[11px] font-mono uppercase px-2 py-0.5 rounded border border-zinc-400 dark:border-zinc-700 bg-white/80 dark:bg-zinc-900"
          >
            v1.0
          </span>
        </div>
        <p data-testid="app-subtitle" className="text-xs text-zinc-600 dark:text-zinc-400 mt-1">
          Real-Time Classroom Comprehension Radar • Monochrome 3-Tier Edition
        </p>
      </div>

      <div data-testid="header-actions" className="flex flex-wrap items-center gap-3">
        {!isStudentLink && (
          <div
            data-testid="role-tablist"
            role="tablist"
            aria-label="Select dashboard perspective"
            className="inline-flex rounded-xl p-1 bg-zinc-200/90 dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-800"
          >
            {tabs.map((tab) => {
              const isSelected = role === tab.id;
              return (
                <button
                  key={tab.id}
                  data-testid={`role-tab-${tab.id}`}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  aria-label={`Switch to ${tab.label}`}
                  tabIndex={0}
                  onClick={() => setRole(tab.id)}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all focus:outline-none focus:ring-2 focus:ring-zinc-500 ${
                    isSelected
                      ? 'bg-zinc-900 text-white dark:bg-white dark:text-black shadow-sm'
                      : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        )}

        <button
          data-testid="theme-toggle-btn"
          type="button"
          onClick={toggleTheme}
          aria-label={`Activate ${theme === 'dark' ? 'light' : 'dark'} theme`}
          className="px-3.5 py-2 rounded-xl text-xs font-semibold border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition focus:outline-none focus:ring-2 focus:ring-zinc-500"
        >
          {theme === 'dark' ? '☀ Light' : '☾ Dark'}
        </button>
      </div>
    </header>
  );
};
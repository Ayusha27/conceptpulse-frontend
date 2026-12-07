import React from 'react';
import { usePulse } from '../context/PulseContext';

export const ComprehensionMeter: React.FC = () => {
  const { state, resetPulse, role } = usePulse();
  if (!state) return null;

  const { topic } = state;
  const isStudent = role === 'student';

  return (
    <div data-testid="comprehension-overview-wrapper">
      {topic.alert && (
        isStudent ? (
          <div
            data-testid="student-alert-banner"
            role="status"
            aria-live="polite"
            className="mb-6 rounded-2xl p-4 border border-zinc-300 dark:border-zinc-700 bg-zinc-100 dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100"
          >
            <p className="text-xs font-extrabold uppercase tracking-wide">
              Instructor Notified ({topic.confusion_percent}% Confused)
            </p>
            <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-0.5">
              Over 25% of the class requested a pause on “{topic.title}”. Hang tight for a quick recap!
            </p>
          </div>
        ) : (
          <div
            data-testid="threshold-alert-banner"
            role="alert"
            aria-live="assertive"
            className="mb-6 rounded-2xl p-5 border-2 border-zinc-900 dark:border-white bg-gradient-to-r from-black via-zinc-800 to-zinc-700 dark:from-white dark:via-zinc-200 dark:to-zinc-300 text-white dark:text-black flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-lg"
          >
            <div data-testid="threshold-alert-text">
              <p className="text-sm font-extrabold uppercase tracking-wide">
                Pause &amp; Re-Explain Alert ({topic.confusion_percent}% Confused)
              </p>
              <p className="text-xs opacity-85 mt-0.5">
                Classroom confusion crossed the 25% threshold on “{topic.title}”.
              </p>
            </div>
            <button
              data-testid="alert-acknowledge-btn"
              type="button"
              onClick={resetPulse}
              aria-label="Acknowledge confusion alert and reset meter"
              className="px-4 py-2 rounded-xl text-xs font-bold bg-white text-black dark:bg-black dark:text-white hover:opacity-90 transition focus:outline-none focus:ring-2 focus:ring-zinc-500"
            >
              Acknowledge &amp; Reset
            </button>
          </div>
        )
      )}

      <section
        data-testid="live-meter-card"
        aria-label="Live topic comprehension gauge"
        className="rounded-2xl p-6 mb-8 border border-zinc-300 dark:border-zinc-800 bg-card-light dark:bg-card-dark shadow-sm"
      >
        <div data-testid="meter-header-row" className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-4">
          <div data-testid="active-topic-block">
            <span className="text-[11px] font-mono uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
              Active Lecture Topic
            </span>
            <h2 data-testid="active-topic-title" className="text-xl sm:text-2xl font-bold mt-1">
              {topic.title}
            </h2>
          </div>

          <div data-testid="confusion-metric-block" className="sm:text-right">
            <span data-testid="confusion-percentage-value" className="text-3xl font-black tracking-tight">
              {topic.confusion_percent}%
            </span>
            <p data-testid="confusion-student-count" className="text-xs text-zinc-600 dark:text-zinc-400">
              {topic.confusion_count} of {topic.active_students} students lost
            </p>
          </div>
        </div>

        <div
          data-testid="confusion-progressbar"
          role="progressbar"
          aria-label="Current classroom confusion percentage"
          aria-valuenow={Math.round(topic.confusion_percent)}
          aria-valuemin={0}
          aria-valuemax={100}
          className="w-full h-3.5 rounded-full bg-zinc-300 dark:bg-zinc-800 overflow-hidden p-0.5"
        >
          <div
            data-testid="confusion-progress-fill"
            className="h-full rounded-full bg-gradient-to-r from-zinc-500 via-zinc-800 to-black dark:from-zinc-500 dark:via-zinc-200 dark:to-white transition-all duration-500"
            style={{ width: `${Math.min(topic.confusion_percent, 100)}%` }}
          />
        </div>
      </section>
    </div>
  );
};

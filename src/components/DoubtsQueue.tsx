import React from 'react';
import { usePulse } from '../context/PulseContext';

export const DoubtsQueue: React.FC = () => {
  const { state, role, upvoteDoubt, resolveDoubt } = usePulse();
  if (!state) return null;

  const { doubts } = state;

  return (
    <section
      data-testid="doubts-queue-section"
      aria-label="Live upvoted student micro-doubts"
      className="mt-8 rounded-2xl p-6 border border-zinc-300 dark:border-zinc-800 bg-card-light dark:bg-card-dark"
    >
      <h3 data-testid="doubts-queue-heading" className="text-xs font-mono uppercase tracking-widest text-zinc-500 dark:text-zinc-400 mb-4">
        Upvoted Micro-Doubts ({doubts.length})
      </h3>

      {doubts.length === 0 ? (
        <p data-testid="empty-doubts-text" className="text-xs text-zinc-500">
          No micro-doubts submitted for this topic yet.
        </p>
      ) : (
        <div data-testid="doubts-list" className="space-y-3">
          {doubts.map((doubt) => (
            <div
              key={doubt.id}
              data-testid={`doubt-card-${doubt.id}`}
              className={`flex items-center justify-between gap-4 p-3.5 rounded-xl border transition ${
                doubt.resolved
                  ? 'border-zinc-200 dark:border-zinc-800/50 opacity-50 bg-zinc-100/50 dark:bg-zinc-950/40'
                  : 'border-zinc-300 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950'
              }`}
            >
              <span
                data-testid={`doubt-question-${doubt.id}`}
                className={`text-sm ${doubt.resolved ? 'line-through' : ''}`}
              >
                {doubt.question}
              </span>

              <div data-testid={`doubt-controls-${doubt.id}`} className="flex items-center gap-2 shrink-0">
                <button
                  data-testid={`upvote-btn-${doubt.id}`}
                  type="button"
                  onClick={() => upvoteDoubt(doubt.id)}
                  aria-label={`Upvote doubt: ${doubt.question}`}
                  className="px-3 py-1 rounded-lg text-xs font-bold border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 hover:bg-zinc-200 dark:hover:bg-zinc-800 transition focus:outline-none focus:ring-2 focus:ring-zinc-500"
                >
                  ▲ {doubt.upvotes}
                </button>

                {!doubt.resolved && role !== 'student' && (
                  <button
                    data-testid={`resolve-btn-${doubt.id}`}
                    type="button"
                    onClick={() => resolveDoubt(doubt.id)}
                    aria-label={`Mark doubt resolved: ${doubt.question}`}
                    className="px-3 py-1 rounded-lg text-xs font-semibold bg-zinc-900 dark:bg-white text-white dark:text-black hover:opacity-85 transition focus:outline-none focus:ring-2 focus:ring-zinc-500"
                  >
                    Resolve
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
};
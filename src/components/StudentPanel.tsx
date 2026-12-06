import React, { useState } from 'react';
import { usePulse } from '../context/PulseContext';

export const StudentPanel: React.FC = () => {
  const { hasVoted, sendConfusionPulse, postDoubt } = usePulse();
  const [doubtInput, setDoubtInput] = useState('');

  const handleDoubtSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!doubtInput.trim()) return;
    await postDoubt(doubtInput.trim());
    setDoubtInput('');
  };

  return (
    <section
      data-testid="student-panel"
      role="tabpanel"
      aria-label="Student Anonymous Feedback Panel"
      className="rounded-2xl p-6 border border-zinc-300 dark:border-zinc-800 bg-card-light dark:bg-card-dark"
    >
      <h3 data-testid="student-panel-heading" className="text-xs font-mono uppercase tracking-widest text-zinc-500 dark:text-zinc-400 mb-4">
        Student Pulse (Anonymous)
      </h3>

      <button
        data-testid="student-confused-btn"
        type="button"
        disabled={hasVoted}
        onClick={sendConfusionPulse}
        aria-label="Signal anonymous confusion on active topic"
        className={`w-full py-3.5 px-4 rounded-xl text-sm font-extrabold mb-5 transition focus:outline-none focus:ring-2 focus:ring-zinc-500 ${
          hasVoted
            ? 'bg-zinc-200 dark:bg-zinc-800 text-zinc-500 cursor-not-allowed'
            : 'bg-gradient-to-r from-black via-zinc-800 to-zinc-700 dark:from-white dark:via-zinc-200 dark:to-zinc-400 text-white dark:text-black shadow-md hover:opacity-95'
        }`}
      >
        {hasVoted ? '✓ Confusion Signal Recorded' : 'I’m Lost on This Step'}
      </button>

      <form data-testid="post-doubt-form" onSubmit={handleDoubtSubmit} className="flex gap-2.5">
        <label htmlFor="doubt-question-input" className="sr-only">
          Anonymous Micro-Doubt Question
        </label>
        <input
          id="doubt-question-input"
          data-testid="doubt-question-input"
          type="text"
          maxLength={140}
          placeholder="Ask an anonymous micro-doubt (max 140 chars)..."
          value={doubtInput}
          onChange={(e) => setDoubtInput(e.target.value)}
          aria-label="Anonymous micro-doubt question"
          className="flex-1 rounded-xl px-3.5 py-2.5 text-sm bg-zinc-100 dark:bg-zinc-950 border border-zinc-300 dark:border-zinc-700 focus:outline-none focus:ring-2 focus:ring-zinc-500"
        />
        <button
          data-testid="post-doubt-btn"
          type="submit"
          aria-label="Post anonymous micro-doubt"
          className="rounded-xl px-4 py-2.5 text-sm font-bold bg-zinc-900 dark:bg-white text-white dark:text-black hover:opacity-90 transition focus:outline-none focus:ring-2 focus:ring-zinc-500"
        >
          Post
        </button>
      </form>
    </section>
  );
};
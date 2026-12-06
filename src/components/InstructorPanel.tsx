import React, { useState } from 'react';
import { usePulse } from '../context/PulseContext';

export const InstructorPanel: React.FC = () => {
  const { launchTopic, simulateRush, resetPulse, isSimulating } = usePulse();
  const [topicInput, setTopicInput] = useState('');
  const [classSize, setClassSize] = useState(40);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!topicInput.trim()) return;
    await launchTopic(topicInput.trim(), classSize);
    setTopicInput('');
  };

  return (
    <section
      data-testid="instructor-panel"
      role="tabpanel"
      aria-label="Instructor Console"
      className="rounded-2xl p-6 border border-zinc-300 dark:border-zinc-800 bg-card-light dark:bg-card-dark"
    >
      <h3 data-testid="instructor-panel-heading" className="text-xs font-mono uppercase tracking-widest text-zinc-500 dark:text-zinc-400 mb-4">
        Instructor Console
      </h3>

      <form data-testid="launch-topic-form" onSubmit={handleSubmit} className="space-y-3 mb-5">
        <div data-testid="topic-input-group">
          <label htmlFor="topic-title-input" className="sr-only">
            New Lecture Topic Title
          </label>
          <input
            id="topic-title-input"
            data-testid="topic-title-input"
            type="text"
            placeholder="Switch topic (e.g., Kubernetes NodePort vs ClusterIP)..."
            value={topicInput}
            onChange={(e) => setTopicInput(e.target.value)}
            aria-label="New lecture topic title"
            className="w-full rounded-xl px-3.5 py-2.5 text-sm bg-zinc-100 dark:bg-zinc-950 border border-zinc-300 dark:border-zinc-700 focus:outline-none focus:ring-2 focus:ring-zinc-500"
          />
        </div>

        <div data-testid="topic-submit-row" className="flex gap-2.5">
          <label htmlFor="class-size-input" className="sr-only">
            Active Student Count
          </label>
          <input
            id="class-size-input"
            data-testid="class-size-input"
            type="number"
            min={5}
            max={500}
            value={classSize}
            onChange={(e) => setClassSize(Number(e.target.value))}
            aria-label="Active student count"
            className="w-24 rounded-xl px-3 py-2.5 text-sm bg-zinc-100 dark:bg-zinc-950 border border-zinc-300 dark:border-zinc-700 focus:outline-none focus:ring-2 focus:ring-zinc-500"
          />
          <button
            data-testid="launch-topic-btn"
            type="submit"
            aria-label="Launch new active topic"
            className="flex-1 rounded-xl py-2.5 px-4 text-sm font-bold bg-gradient-to-r from-black via-zinc-800 to-zinc-700 dark:from-white dark:via-zinc-200 dark:to-zinc-300 text-white dark:text-black hover:opacity-90 transition focus:outline-none focus:ring-2 focus:ring-zinc-500"
          >
            Launch Topic
          </button>
        </div>
      </form>

      <div
        data-testid="instructor-simulation-controls"
        className="pt-4 border-t border-zinc-200 dark:border-zinc-800 flex flex-wrap gap-2.5"
      >
        <button
          data-testid="simulate-spike-btn"
          type="button"
          disabled={isSimulating}
          onClick={simulateRush}
          aria-label="Simulate 12-student confusion spike and CPU load"
          className="flex-1 rounded-xl py-2.5 px-3 text-xs font-semibold border border-zinc-400 dark:border-zinc-600 bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 transition focus:outline-none focus:ring-2 focus:ring-zinc-500 disabled:opacity-50"
        >
          {isSimulating ? 'Simulating CPU & Pulse Spike...' : 'Simulate 12-Student Spike'}
        </button>

        <button
          data-testid="reset-meter-btn"
          type="button"
          onClick={resetPulse}
          aria-label="Reset confusion counter to zero"
          className="rounded-xl py-2.5 px-3.5 text-xs font-semibold border border-zinc-300 dark:border-zinc-700 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition focus:outline-none focus:ring-2 focus:ring-zinc-500"
        >
          Reset
        </button>
      </div>
    </section>
  );
};
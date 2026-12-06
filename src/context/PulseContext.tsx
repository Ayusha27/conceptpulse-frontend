import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { ClassroomState, ThemeMode, ViewRole } from '../types/pulse';

interface PulseContextValue {
  theme: ThemeMode;
  toggleTheme: () => void;
  role: ViewRole;
  setRole: (role: ViewRole) => void;
  state: ClassroomState | null;
  loading: boolean;
  error: string | null;
  hasVoted: boolean;
  isSimulating: boolean;
  launchTopic: (title: string, activeStudents: number) => Promise<void>;
  sendConfusionPulse: () => Promise<void>;
  simulateRush: () => Promise<void>;
  resetPulse: () => Promise<void>;
  postDoubt: (question: string) => Promise<void>;
  upvoteDoubt: (id: number) => Promise<void>;
  resolveDoubt: (id: number) => Promise<void>;
}

const PulseContext = createContext<PulseContextValue | undefined>(undefined);

export const PulseProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [theme, setTheme] = useState<ThemeMode>('dark');
  const [role, setRole] = useState<ViewRole>('both');
  const [state, setState] = useState<ClassroomState | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [hasVoted, setHasVoted] = useState<boolean>(false);
  const [isSimulating, setIsSimulating] = useState<boolean>(false);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);

  const toggleTheme = () => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));

  const fetchState = useCallback(async () => {
    try {
      const res = await fetch('/api/state');
      if (!res.ok) throw new Error('Backend unreachable');
      const data: ClassroomState = await res.json();
      setState(data);
      setError(null);
    } catch {
      setError('Waiting for FastAPI Backend (/api/state)...');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchState();
    const timer = setInterval(fetchState, 3000);
    return () => clearInterval(timer);
  }, [fetchState]);

  const launchTopic = async (title: string, activeStudents: number) => {
    await fetch('/api/topics', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title, active_students: activeStudents }),
    });
    setHasVoted(false);
    await fetchState();
  };

  const sendConfusionPulse = async () => {
    await fetch('/api/pulse?count=1', { method: 'POST' });
    setHasVoted(true);
    await fetchState();
  };

  const simulateRush = async () => {
    setIsSimulating(true);
    try {
      await fetch('/api/stress', { method: 'POST' });
      await fetchState();
    } finally {
      setIsSimulating(false);
    }
  };

  const resetPulse = async () => {
    await fetch('/api/reset-pulse', { method: 'POST' });
    setHasVoted(false);
    await fetchState();
  };

  const postDoubt = async (question: string) => {
    await fetch('/api/doubts', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ question }),
    });
    await fetchState();
  };

  const upvoteDoubt = async (id: number) => {
    await fetch(`/api/doubts/${id}/upvote`, { method: 'POST' });
    await fetchState();
  };

  const resolveDoubt = async (id: number) => {
    await fetch(`/api/doubts/${id}/resolve`, { method: 'POST' });
    await fetchState();
  };

  return (
    <PulseContext.Provider
      value={{
        theme,
        toggleTheme,
        role,
        setRole,
        state,
        loading,
        error,
        hasVoted,
        isSimulating,
        launchTopic,
        sendConfusionPulse,
        simulateRush,
        resetPulse,
        postDoubt,
        upvoteDoubt,
        resolveDoubt,
      }}
    >
      {children}
    </PulseContext.Provider>
  );
};

export const usePulse = (): PulseContextValue => {
  const ctx = useContext(PulseContext);
  if (!ctx) throw new Error('usePulse must be used within a PulseProvider');
  return ctx;
};
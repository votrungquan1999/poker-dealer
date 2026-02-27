"use client";

import { createContext, useContext, type ReactNode } from "react";
import { useTimer, type TimerState } from "src/hooks/useTimer";

interface TimerContextValue {
  timeLeft: number;
  state: TimerState;
  duration: number;
  start: () => void;
  pause: () => void;
  reset: () => void;
  resetAndStart: () => void;
  setDuration: (seconds: number) => void;
}

const TimerContext = createContext<TimerContextValue | null>(null);

export function TimerProvider({ children }: { children: ReactNode }) {
  const timer = useTimer({ defaultDuration: 30 });

  return (
    <TimerContext.Provider value={timer}>{children}</TimerContext.Provider>
  );
}

export function useTimerContext(): TimerContextValue {
  const ctx = useContext(TimerContext);
  if (!ctx) {
    throw new Error("useTimerContext must be used within a TimerProvider");
  }
  return ctx;
}

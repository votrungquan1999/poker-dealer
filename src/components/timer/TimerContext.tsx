"use client";

import { createContext, type ReactNode, useContext } from "react";
import { type TimerState, useTimer } from "src/hooks/useTimer";
import { useSoundSettings } from "./SoundSettingsContext";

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
  const { soundPreset } = useSoundSettings();
  const timer = useTimer({ defaultDuration: 30, soundPreset });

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

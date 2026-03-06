"use client";

import {
  createContext,
  type ReactNode,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import type { SoundPreset } from "src/lib/playSound";

const STORAGE_KEY = "timer-sound";
const DEFAULT_PRESET: SoundPreset = "alert";

interface SoundSettingsContextValue {
  soundPreset: SoundPreset;
  setSoundPreset: (preset: SoundPreset) => void;
}

const SoundSettingsContext = createContext<SoundSettingsContextValue | null>(
  null,
);

function isValidPreset(value: unknown): value is SoundPreset {
  return (
    value === "gentle" ||
    value === "alert" ||
    value === "alarm" ||
    value === "buzzer"
  );
}

export function SoundSettingsProvider({ children }: { children: ReactNode }) {
  const [soundPreset, setSoundPresetState] =
    useState<SoundPreset>(DEFAULT_PRESET);

  // Read persisted preference on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (isValidPreset(stored)) {
        setSoundPresetState(stored);
      }
    } catch {
      // localStorage not available
    }
  }, []);

  const setSoundPreset = useCallback((preset: SoundPreset) => {
    setSoundPresetState(preset);
    try {
      localStorage.setItem(STORAGE_KEY, preset);
    } catch {
      // localStorage not available
    }
  }, []);

  return (
    <SoundSettingsContext.Provider value={{ soundPreset, setSoundPreset }}>
      {children}
    </SoundSettingsContext.Provider>
  );
}

export function useSoundSettings(): SoundSettingsContextValue {
  const ctx = useContext(SoundSettingsContext);
  if (!ctx) {
    throw new Error(
      "useSoundSettings must be used within a SoundSettingsProvider",
    );
  }
  return ctx;
}

"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { playSound, type SoundPreset } from "src/lib/playSound";

export type TimerState = "idle" | "running" | "paused" | "expired";

interface UseTimerOptions {
  defaultDuration: number; // seconds
  soundPreset: SoundPreset;
}

interface UseTimerReturn {
  timeLeft: number;
  state: TimerState;
  duration: number;
  start: () => void;
  pause: () => void;
  reset: () => void;
  resetAndStart: () => void;
  setDuration: (seconds: number) => void;
}

export function useTimer({
  defaultDuration,
  soundPreset,
}: UseTimerOptions): UseTimerReturn {
  const [duration, setDurationState] = useState(defaultDuration);
  const [timeLeft, setTimeLeft] = useState(defaultDuration);
  const [state, setState] = useState<TimerState>("idle");
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const soundPresetRef = useRef(soundPreset);

  // Keep ref in sync so interval callbacks always use the latest preset
  useEffect(() => {
    soundPresetRef.current = soundPreset;
  }, [soundPreset]);

  const clearTimer = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  const onExpire = useCallback(() => {
    playSound(soundPresetRef.current);
    try {
      if (navigator.vibrate) {
        navigator.vibrate([200, 100, 200]);
      }
    } catch {
      // Vibration not supported
    }
  }, []);

  const start = useCallback(() => {
    if (state === "expired") return;
    clearTimer();
    setState("running");

    intervalRef.current = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearTimer();
          setState("expired");
          onExpire();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  }, [state, clearTimer, onExpire]);

  const pause = useCallback(() => {
    if (state !== "running") return;
    clearTimer();
    setState("paused");
  }, [state, clearTimer]);

  const reset = useCallback(() => {
    clearTimer();
    setTimeLeft(duration);
    setState("idle");
  }, [clearTimer, duration]);

  const resetAndStart = useCallback(() => {
    clearTimer();
    setTimeLeft(duration);
    setState("running");

    intervalRef.current = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearTimer();
          setState("expired");
          onExpire();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  }, [clearTimer, duration, onExpire]);

  const setDuration = useCallback(
    (seconds: number) => {
      setDurationState(seconds);
      if (state === "idle" || state === "expired") {
        setTimeLeft(seconds);
      }
    },
    [state],
  );

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      clearTimer();
    };
  }, [clearTimer]);

  return {
    timeLeft,
    state,
    duration,
    start,
    pause,
    reset,
    resetAndStart,
    setDuration,
  };
}

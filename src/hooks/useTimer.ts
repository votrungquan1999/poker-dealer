"use client";

import { useCallback, useEffect, useRef, useState } from "react";

export type TimerState = "idle" | "running" | "paused" | "expired";

interface UseTimerOptions {
  defaultDuration: number; // seconds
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

export function useTimer({ defaultDuration }: UseTimerOptions): UseTimerReturn {
  const [duration, setDurationState] = useState(defaultDuration);
  const [timeLeft, setTimeLeft] = useState(defaultDuration);
  const [state, setState] = useState<TimerState>("idle");
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const audioRef = useRef<AudioContext | null>(null);

  const clearTimer = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  const playPing = useCallback(() => {
    try {
      const ctx = audioRef.current ?? new AudioContext();
      audioRef.current = ctx;

      // Create a short, clear ping sound
      const oscillator = ctx.createOscillator();
      const gainNode = ctx.createGain();

      oscillator.connect(gainNode);
      gainNode.connect(ctx.destination);

      oscillator.type = "sine";
      oscillator.frequency.setValueAtTime(880, ctx.currentTime); // A5 note
      oscillator.frequency.setValueAtTime(1760, ctx.currentTime + 0.1); // A6

      gainNode.gain.setValueAtTime(0.5, ctx.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.5);

      oscillator.start(ctx.currentTime);
      oscillator.stop(ctx.currentTime + 0.5);
    } catch {
      // Audio not supported — fail silently
    }
  }, []);

  const vibrate = useCallback(() => {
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
          playPing();
          vibrate();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  }, [state, clearTimer, playPing, vibrate]);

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
          playPing();
          vibrate();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  }, [clearTimer, duration, playPing, vibrate]);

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

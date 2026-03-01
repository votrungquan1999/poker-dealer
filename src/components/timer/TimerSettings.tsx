"use client";

import { useTimerContext } from "./TimerContext";

const PRESETS = [15, 30, 60] as const;

export function TimerSettings() {
  const { duration, setDuration } = useTimerContext();

  return (
    <div className="flex items-center justify-center gap-3 pt-4">
      {PRESETS.map((seconds) => (
        <button
          key={seconds}
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            setDuration(seconds);
          }}
          className={`
            rounded-full px-5 py-2.5 text-sm font-medium transition-all active:scale-95 min-h-[44px]
            ${
              duration === seconds
                ? "bg-zinc-900 text-white dark:bg-white dark:text-black"
                : "bg-zinc-200 text-zinc-600 hover:bg-zinc-300 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-700"
            }
          `}
        >
          {seconds}s
        </button>
      ))}
    </div>
  );
}

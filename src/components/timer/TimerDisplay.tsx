"use client";

import { useTimerContext } from "./TimerContext";

function formatTime(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins}:${secs.toString().padStart(2, "0")}`;
}

export function TimerDisplay() {
  const { timeLeft, state } = useTimerContext();
  const isExpired = state === "expired";

  return (
    <div className="flex flex-1 items-center justify-center select-none">
      <span
        className={`
          font-mono font-bold tabular-nums transition-colors duration-300
          text-[min(45vw,50vh)] leading-none
          ${isExpired ? "text-amber-400 animate-pulse" : "text-zinc-900 dark:text-white"}
        `}
      >
        {formatTime(timeLeft)}
      </span>
    </div>
  );
}

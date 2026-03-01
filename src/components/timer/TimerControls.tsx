"use client";

import { useTimerContext } from "./TimerContext";

export function TimerControls() {
  const { state, start, pause, reset } = useTimerContext();

  return (
    <div className="flex items-center justify-center gap-4 pb-6">
      {state === "idle" && (
        <button
          type="button"
          onClick={onClickStop(start)}
          className="rounded-full bg-emerald-500 px-10 py-4 text-lg font-semibold text-white transition-all active:scale-95 hover:bg-emerald-400 min-h-[56px]"
        >
          Start
        </button>
      )}

      {state === "running" && (
        <button
          type="button"
          onClick={onClickStop(pause)}
          className="rounded-full bg-amber-500 px-10 py-4 text-lg font-semibold text-white transition-all active:scale-95 hover:bg-amber-400 min-h-[56px]"
        >
          Pause
        </button>
      )}

      {state === "paused" && (
        <>
          <button
            type="button"
            onClick={onClickStop(start)}
            className="rounded-full bg-emerald-500 px-10 py-4 text-lg font-semibold text-white transition-all active:scale-95 hover:bg-emerald-400 min-h-[56px]"
          >
            Resume
          </button>
          <button
            type="button"
            onClick={onClickStop(reset)}
            className="rounded-full bg-zinc-300 px-10 py-4 text-lg font-semibold text-zinc-700 transition-all active:scale-95 hover:bg-zinc-200 dark:bg-zinc-600 dark:text-white dark:hover:bg-zinc-500 min-h-[56px]"
          >
            Reset
          </button>
        </>
      )}

      {state === "expired" && (
        <p className="text-lg text-zinc-500 dark:text-zinc-400 animate-pulse">
          Tap anywhere to reset
        </p>
      )}
    </div>
  );
}

/** Stop event propagation so button clicks don't trigger the tap-to-reset on the parent */
function onClickStop(handler: () => void) {
  return (e: React.MouseEvent) => {
    e.stopPropagation();
    handler();
  };
}

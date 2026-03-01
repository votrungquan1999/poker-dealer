"use client";

import { useTimerContext } from "src/components/timer/TimerContext";
import { TimerControls } from "src/components/timer/TimerControls";
import { TimerDisplay } from "src/components/timer/TimerDisplay";
import { TimerSettings } from "src/components/timer/TimerSettings";

export function TimerPageContent() {
  const { state, resetAndStart } = useTimerContext();

  const handleTapReset = () => {
    if (state === "running" || state === "expired") {
      resetAndStart();
    }
  };

  return (
    <div className="flex h-full flex-col bg-zinc-100 dark:bg-zinc-950 select-none">
      <div className="relative z-10">
        <TimerSettings />
      </div>

      {/* biome-ignore lint/a11y/useSemanticElements: using <button> here would nest buttons from child components */}
      <div
        role="button"
        tabIndex={0}
        className="flex flex-1 items-center justify-center cursor-pointer"
        onClick={handleTapReset}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            handleTapReset();
          }
        }}
      >
        <TimerDisplay />
      </div>

      <div className="relative z-10">
        <TimerControls />
      </div>
    </div>
  );
}

"use client";

import { useRef } from "react";
import type { SoundPreset } from "src/lib/playSound";
import { playSound } from "src/lib/playSound";
import { useSoundSettings } from "./SoundSettingsContext";
import { useTimerContext } from "./TimerContext";

const DURATION_PRESETS = [15, 30, 60] as const;

const SOUND_PRESETS: { value: SoundPreset; label: string; icon: string }[] = [
  { value: "gentle", label: "Gentle", icon: "🔈" },
  { value: "alert", label: "Alert", icon: "🔔" },
  { value: "alarm", label: "Alarm", icon: "🚨" },
  { value: "buzzer", label: "Buzzer", icon: "📢" },
];

export function TimerSettings() {
  const { duration, setDuration } = useTimerContext();
  const { soundPreset, setSoundPreset } = useSoundSettings();
  const dialogRef = useRef<HTMLDialogElement>(null);

  return (
    <>
      <div className="flex items-center justify-center gap-3 pt-4">
        {DURATION_PRESETS.map((seconds) => (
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

        {/* Settings button */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            dialogRef.current?.showModal();
          }}
          className="rounded-full bg-zinc-200 text-zinc-600 hover:bg-zinc-300 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-700 px-3 py-2.5 text-sm transition-all active:scale-95 min-h-[44px]"
          aria-label="Sound settings"
        >
          ⚙️
        </button>
      </div>

      {/* Sound settings dialog */}
      <dialog
        ref={dialogRef}
        onClick={(e) => {
          // Close when clicking the backdrop
          if (e.target === dialogRef.current) {
            dialogRef.current?.close();
          }
        }}
        onKeyDown={undefined}
        className="
          backdrop:bg-black/50 backdrop:backdrop-blur-sm
          bg-transparent p-0 m-auto
          open:flex open:items-center open:justify-center
          max-w-none max-h-none w-full h-full
        "
      >
        <div className="bg-zinc-100 dark:bg-zinc-900 rounded-2xl p-6 shadow-2xl w-[min(90vw,320px)]">
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-base font-semibold text-zinc-900 dark:text-white">
              Timeout Sound
            </h2>
            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              className="text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200 transition-colors text-xl leading-none p-1"
              aria-label="Close"
            >
              ✕
            </button>
          </div>

          <div className="flex flex-col gap-2">
            {SOUND_PRESETS.map(({ value, label, icon }) => (
              <button
                key={value}
                type="button"
                onClick={() => {
                  setSoundPreset(value);
                  playSound(value);
                }}
                className={`
                  flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-all active:scale-[0.98]
                  ${
                    soundPreset === value
                      ? "bg-zinc-900 text-white dark:bg-white dark:text-black"
                      : "bg-zinc-200 text-zinc-700 hover:bg-zinc-300 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-700"
                  }
                `}
              >
                <span className="text-lg">{icon}</span>
                <span>{label}</span>
              </button>
            ))}
          </div>
        </div>
      </dialog>
    </>
  );
}

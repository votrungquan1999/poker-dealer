"use client";

import { PlayerList } from "src/components/pot/PlayerList";
import { usePotContext } from "src/components/pot/PotContext";
import { PotResults } from "src/components/pot/PotResults";

export function PotPageContent() {
  const { result, calculate, clear } = usePotContext();

  return (
    <div className="flex h-full flex-col bg-zinc-100 dark:bg-zinc-950 overflow-y-auto">
      <div className="mx-auto flex w-full max-w-lg flex-col gap-6 p-4">
        <h1 className="text-lg font-semibold text-zinc-900 dark:text-white">
          Side Pot Calculator
        </h1>

        <PlayerList />

        <div className="flex gap-3">
          <button
            type="button"
            onClick={calculate}
            className="flex-1 rounded-full bg-emerald-500 py-3 text-sm font-semibold text-white transition-all active:scale-95 hover:bg-emerald-400 min-h-[48px]"
          >
            Calculate
          </button>
          {result && (
            <button
              type="button"
              onClick={clear}
              className="rounded-full bg-zinc-300 px-6 py-3 text-sm font-semibold text-zinc-700 transition-all active:scale-95 hover:bg-zinc-200 dark:bg-zinc-700 dark:text-white dark:hover:bg-zinc-600 min-h-[48px]"
            >
              Clear
            </button>
          )}
        </div>

        <PotResults />
      </div>
    </div>
  );
}

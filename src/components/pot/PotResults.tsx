"use client";

import { usePotContext } from "./PotContext";

export function PotResults() {
  const { players, result } = usePotContext();

  if (!result) return null;

  const potLabel = (index: number) =>
    index === 0 ? "Main Pot" : `Side Pot ${index}`;

  const playerName = (playerIndex: number) =>
    players[playerIndex]?.name ?? `Player ${playerIndex + 1}`;

  return (
    <div className="flex flex-col gap-3">
      <h2 className="text-sm font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
        Results
      </h2>

      {result.pots.length === 0 && (
        <p className="text-sm text-zinc-400 dark:text-zinc-500">
          No pots to calculate.
        </p>
      )}

      {result.pots.map((pot, i) => (
        <div
          key={potLabel(i)}
          className="rounded-xl bg-zinc-100 p-4 dark:bg-zinc-800"
        >
          <div className="flex items-baseline justify-between">
            <span className="text-sm font-medium text-zinc-600 dark:text-zinc-300">
              {potLabel(i)}
            </span>
            <span className="text-lg font-bold text-emerald-600 dark:text-emerald-400">
              ${pot.amount.toLocaleString()}
            </span>
          </div>
          <p className="mt-1 text-xs text-zinc-400 dark:text-zinc-500">
            {pot.eligiblePlayerIndices.map(playerName).join(", ")}
          </p>
        </div>
      ))}

      {result.returned && (
        <div className="rounded-xl border border-amber-500/30 bg-amber-500/10 p-4">
          <div className="flex items-baseline justify-between">
            <span className="text-sm font-medium text-amber-600 dark:text-amber-300">
              Returned
            </span>
            <span className="text-lg font-bold text-amber-600 dark:text-amber-400">
              ${result.returned.amount.toLocaleString()}
            </span>
          </div>
          <p className="mt-1 text-xs text-amber-600/70 dark:text-amber-300/70">
            → {playerName(result.returned.playerIndex)}
          </p>
        </div>
      )}
    </div>
  );
}

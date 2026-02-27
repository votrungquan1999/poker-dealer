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
      <h2 className="text-sm font-semibold uppercase tracking-wider text-zinc-400">
        Results
      </h2>

      {result.pots.length === 0 && (
        <p className="text-sm text-zinc-500">No pots to calculate.</p>
      )}

      {result.pots.map((pot, i) => (
        <div key={potLabel(i)} className="rounded-xl bg-zinc-800 p-4">
          <div className="flex items-baseline justify-between">
            <span className="text-sm font-medium text-zinc-300">
              {potLabel(i)}
            </span>
            <span className="text-lg font-bold text-emerald-400">
              ${pot.amount.toLocaleString()}
            </span>
          </div>
          <p className="mt-1 text-xs text-zinc-500">
            {pot.eligiblePlayerIndices.map(playerName).join(", ")}
          </p>
        </div>
      ))}

      {result.returned && (
        <div className="rounded-xl border border-amber-500/30 bg-amber-500/10 p-4">
          <div className="flex items-baseline justify-between">
            <span className="text-sm font-medium text-amber-300">Returned</span>
            <span className="text-lg font-bold text-amber-400">
              ${result.returned.amount.toLocaleString()}
            </span>
          </div>
          <p className="mt-1 text-xs text-amber-300/70">
            → {playerName(result.returned.playerIndex)}
          </p>
        </div>
      )}
    </div>
  );
}

"use client";

import { usePotContext } from "./PotContext";

export function PlayerList() {
  const { players, addPlayer, removePlayer, updatePlayer } = usePotContext();

  return (
    <div className="flex flex-col gap-3">
      {players.map((player) => (
        <div key={player.id} className="flex items-center gap-2">
          <input
            type="text"
            value={player.name}
            onChange={(e) => updatePlayer(player.id, "name", e.target.value)}
            className="w-28 rounded-lg bg-zinc-100 px-3 py-2.5 text-sm text-zinc-900 placeholder-zinc-400 outline-none focus:ring-1 focus:ring-zinc-300 dark:bg-zinc-800 dark:text-white dark:placeholder-zinc-500 dark:focus:ring-zinc-600"
            placeholder="Name"
          />
          <div className="relative flex-1">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-zinc-400 dark:text-zinc-500">
              $
            </span>
            <input
              type="number"
              inputMode="numeric"
              value={player.amount || ""}
              onChange={(e) =>
                updatePlayer(player.id, "amount", e.target.value)
              }
              className="w-full rounded-lg bg-zinc-100 py-2.5 pl-7 pr-3 text-sm text-zinc-900 placeholder-zinc-400 outline-none focus:ring-1 focus:ring-zinc-300 dark:bg-zinc-800 dark:text-white dark:placeholder-zinc-500 dark:focus:ring-zinc-600 [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
              placeholder="All-in amount"
            />
          </div>
          {players.length > 2 && (
            <button
              type="button"
              onClick={() => removePlayer(player.id)}
              className="flex h-10 w-10 items-center justify-center rounded-lg text-zinc-400 transition-colors hover:bg-zinc-200 hover:text-red-500 dark:text-zinc-500 dark:hover:bg-zinc-800 dark:hover:text-red-400 active:scale-95"
              aria-label={`Remove ${player.name}`}
            >
              ✕
            </button>
          )}
        </div>
      ))}

      <button
        type="button"
        onClick={addPlayer}
        className="rounded-lg border border-dashed border-zinc-300 py-2.5 text-sm text-zinc-500 transition-colors hover:border-zinc-400 hover:text-zinc-700 dark:border-zinc-700 dark:text-zinc-400 dark:hover:border-zinc-500 dark:hover:text-zinc-300 active:scale-[0.98]"
      >
        + Add Player
      </button>
    </div>
  );
}

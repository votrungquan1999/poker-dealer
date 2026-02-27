"use client";

import {
  createContext,
  type ReactNode,
  useCallback,
  useContext,
  useState,
} from "react";
import {
  type CalculatePotsResult,
  calculatePots,
  type Player,
} from "src/lib/calculatePots";

interface PotContextValue {
  players: Player[];
  result: CalculatePotsResult | null;
  addPlayer: () => void;
  removePlayer: (id: string) => void;
  updatePlayer: (id: string, field: "name" | "amount", value: string) => void;
  calculate: () => void;
  clear: () => void;
}

const PotContext = createContext<PotContextValue | null>(null);

let nextId = 1;

function createPlayer(): Player {
  const id = String(nextId++);
  return { id, name: `Player ${id}`, amount: 0 };
}

export function PotProvider({ children }: { children: ReactNode }) {
  const [players, setPlayers] = useState<Player[]>([
    createPlayer(),
    createPlayer(),
  ]);
  const [result, setResult] = useState<CalculatePotsResult | null>(null);

  const addPlayer = useCallback(() => {
    setPlayers((prev) => [...prev, createPlayer()]);
  }, []);

  const removePlayer = useCallback((id: string) => {
    setPlayers((prev) => prev.filter((p) => p.id !== id));
  }, []);

  const updatePlayer = useCallback(
    (id: string, field: "name" | "amount", value: string) => {
      setPlayers((prev) =>
        prev.map((p) => {
          if (p.id !== id) return p;
          if (field === "amount") {
            return { ...p, amount: Number(value) || 0 };
          }
          return { ...p, [field]: value };
        }),
      );
    },
    [],
  );

  const calculate = useCallback(() => {
    const activePlayers = players.filter((p) => p.amount > 0);
    setResult(calculatePots(activePlayers));
  }, [players]);

  const clear = useCallback(() => {
    nextId = 1;
    setPlayers([createPlayer(), createPlayer()]);
    setResult(null);
  }, []);

  return (
    <PotContext.Provider
      value={{
        players,
        result,
        addPlayer,
        removePlayer,
        updatePlayer,
        calculate,
        clear,
      }}
    >
      {children}
    </PotContext.Provider>
  );
}

export function usePotContext(): PotContextValue {
  const ctx = useContext(PotContext);
  if (!ctx) {
    throw new Error("usePotContext must be used within a PotProvider");
  }
  return ctx;
}

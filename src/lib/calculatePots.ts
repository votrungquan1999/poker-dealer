export interface Player {
  id: string;
  name: string;
  amount: number;
}

export interface Pot {
  amount: number;
  eligiblePlayerIndices: number[];
}

export interface CalculatePotsResult {
  pots: Pot[];
  returned: { playerIndex: number; amount: number } | null;
}

export function calculatePots(players: Player[]): CalculatePotsResult {
  if (players.length === 0) {
    return { pots: [], returned: null };
  }

  // Create indexed entries, sort by amount ascending
  const indexed = players
    .map((p, i) => ({ originalIndex: i, amount: p.amount }))
    .sort((a, b) => a.amount - b.amount);

  const pots: Pot[] = [];
  let previousLevel = 0;

  for (let i = 0; i < indexed.length; i++) {
    const currentAmount = indexed[i].amount;
    const contribution = currentAmount - previousLevel;

    if (contribution <= 0) {
      continue;
    }

    const eligible = indexed.slice(i).map((e) => e.originalIndex);
    const potAmount = contribution * eligible.length;

    pots.push({
      amount: potAmount,
      eligiblePlayerIndices: eligible,
    });

    previousLevel = currentAmount;
  }

  // If the last pot has only 1 eligible player, those are unmatched chips
  let returned: CalculatePotsResult["returned"] = null;
  if (pots.length > 0) {
    const lastPot = pots[pots.length - 1];
    if (lastPot.eligiblePlayerIndices.length === 1) {
      returned = {
        playerIndex: lastPot.eligiblePlayerIndices[0],
        amount: lastPot.amount,
      };
      pots.pop();
    }
  }

  return { pots, returned };
}

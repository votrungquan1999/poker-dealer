import { describe, expect, it } from "vitest";
import { calculatePots, type Player } from "./calculatePots";

function makePlayers(...amounts: number[]): Player[] {
  return amounts.map((amount, i) => ({
    id: String(i),
    name: `P${i}`,
    amount,
  }));
}

describe("calculatePots", () => {
  it("returns empty result for empty input", () => {
    expect(calculatePots([])).toEqual({
      pots: [],
      returned: null,
    });
  });

  it("single player — no pot, chips returned", () => {
    expect(calculatePots(makePlayers(500))).toEqual({
      pots: [],
      returned: { playerIndex: 0, amount: 500 },
    });
  });

  it("two equal stacks — one pot, no return", () => {
    expect(calculatePots(makePlayers(500, 500))).toEqual({
      pots: [{ amount: 1000, eligiblePlayerIndices: [0, 1] }],
      returned: null,
    });
  });

  it("two unequal stacks — one pot + return", () => {
    expect(calculatePots(makePlayers(300, 500))).toEqual({
      pots: [{ amount: 600, eligiblePlayerIndices: [0, 1] }],
      returned: { playerIndex: 1, amount: 200 },
    });
  });

  it("three-way all-in", () => {
    expect(calculatePots(makePlayers(300, 500, 800))).toEqual({
      pots: [
        { amount: 900, eligiblePlayerIndices: [0, 1, 2] },
        { amount: 400, eligiblePlayerIndices: [1, 2] },
      ],
      returned: { playerIndex: 2, amount: 300 },
    });
  });

  it("classic four-way all-in", () => {
    expect(calculatePots(makePlayers(300, 500, 900, 1000))).toEqual({
      pots: [
        { amount: 1200, eligiblePlayerIndices: [0, 1, 2, 3] },
        { amount: 600, eligiblePlayerIndices: [1, 2, 3] },
        { amount: 800, eligiblePlayerIndices: [2, 3] },
      ],
      returned: { playerIndex: 3, amount: 100 },
    });
  });

  it("all equal stacks — single pot, no return", () => {
    expect(calculatePots(makePlayers(500, 500, 500))).toEqual({
      pots: [{ amount: 1500, eligiblePlayerIndices: [0, 1, 2] }],
      returned: null,
    });
  });

  it("two equal + one smaller — two pots, no return", () => {
    expect(calculatePots(makePlayers(200, 500, 500))).toEqual({
      pots: [
        { amount: 600, eligiblePlayerIndices: [0, 1, 2] },
        { amount: 600, eligiblePlayerIndices: [1, 2] },
      ],
      returned: null,
    });
  });

  it("handles unsorted input — indices match original positions", () => {
    expect(calculatePots(makePlayers(500, 300, 800))).toEqual({
      pots: [
        { amount: 900, eligiblePlayerIndices: [1, 0, 2] },
        { amount: 400, eligiblePlayerIndices: [0, 2] },
      ],
      returned: { playerIndex: 2, amount: 300 },
    });
  });
});

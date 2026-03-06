import { fireEvent, render, screen } from "@testing-library/react";
import { PotProvider } from "src/components/pot/PotContext";
import { PotPageContent } from "src/components/pot/PotPageContent";
import { describe, expect, it } from "vitest";

function renderPotPage() {
  return render(
    <PotProvider>
      <PotPageContent />
    </PotProvider>,
  );
}

describe("Feature: Side Pot Calculator", () => {
  it("should show two player rows with inputs and a Calculate button", () => {
    // Setup
    renderPotPage();

    // Assert
    const nameInputs = screen.getAllByPlaceholderText("Name");
    const amountInputs = screen.getAllByPlaceholderText("All-in amount");
    expect(nameInputs).toHaveLength(2);
    expect(amountInputs).toHaveLength(2);
    expect(
      screen.getByRole("button", { name: "Calculate" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "+ Add Player" }),
    ).toBeInTheDocument();
  });

  it("should add a third player row when clicking Add Player", () => {
    // Setup
    renderPotPage();

    // Action
    fireEvent.click(screen.getByRole("button", { name: "+ Add Player" }));

    // Assert
    expect(screen.getAllByPlaceholderText("Name")).toHaveLength(3);
    expect(screen.getAllByPlaceholderText("All-in amount")).toHaveLength(3);
  });

  it("should remove a player when clicking remove with more than 2 players", () => {
    // Setup — add a 3rd player
    renderPotPage();
    fireEvent.click(screen.getByRole("button", { name: "+ Add Player" }));
    expect(screen.getAllByPlaceholderText("Name")).toHaveLength(3);

    // Action — remove the first player
    const removeButtons = screen.getAllByRole("button", { name: /Remove/ });
    fireEvent.click(removeButtons[0]);

    // Assert
    expect(screen.getAllByPlaceholderText("Name")).toHaveLength(2);
  });

  it("should not show remove buttons when there are only 2 players", () => {
    // Setup
    renderPotPage();

    // Assert
    expect(screen.queryAllByRole("button", { name: /Remove/ })).toHaveLength(0);
  });

  it("should show main pot and returned amount for two unequal players", () => {
    // Setup
    renderPotPage();
    const amountInputs = screen.getAllByPlaceholderText("All-in amount");
    fireEvent.change(amountInputs[0], { target: { value: "300" } });
    fireEvent.change(amountInputs[1], { target: { value: "500" } });

    // Action
    fireEvent.click(screen.getByRole("button", { name: "Calculate" }));

    // Assert
    expect(screen.getByText("Main Pot")).toBeInTheDocument();
    expect(screen.getByText("$600")).toBeInTheDocument();
    expect(screen.getByText("Returned")).toBeInTheDocument();
    expect(screen.getByText("$200")).toBeInTheDocument();
  });

  it("should show main pot, side pot, and returned for three-way all-in", () => {
    // Setup — add 3rd player, set amounts 300/500/800
    renderPotPage();
    fireEvent.click(screen.getByRole("button", { name: "+ Add Player" }));
    const amountInputs = screen.getAllByPlaceholderText("All-in amount");
    fireEvent.change(amountInputs[0], { target: { value: "300" } });
    fireEvent.change(amountInputs[1], { target: { value: "500" } });
    fireEvent.change(amountInputs[2], { target: { value: "800" } });

    // Action
    fireEvent.click(screen.getByRole("button", { name: "Calculate" }));

    // Assert
    expect(screen.getByText("Main Pot")).toBeInTheDocument();
    expect(screen.getByText("$900")).toBeInTheDocument();
    expect(screen.getByText("Side Pot 1")).toBeInTheDocument();
    expect(screen.getByText("$400")).toBeInTheDocument();
    expect(screen.getByText("Returned")).toBeInTheDocument();
    expect(screen.getByText("$300")).toBeInTheDocument();
  });

  it("should reset results and form when clicking Clear", () => {
    // Setup — calculate a pot first
    renderPotPage();
    const amountInputs = screen.getAllByPlaceholderText("All-in amount");
    fireEvent.change(amountInputs[0], { target: { value: "300" } });
    fireEvent.change(amountInputs[1], { target: { value: "500" } });
    fireEvent.click(screen.getByRole("button", { name: "Calculate" }));
    expect(screen.getByText("Main Pot")).toBeInTheDocument();

    // Action
    fireEvent.click(screen.getByRole("button", { name: "Clear" }));

    // Assert — results gone, form reset to 2 default players
    expect(screen.queryByText("Main Pot")).not.toBeInTheDocument();
    expect(screen.queryByText("Results")).not.toBeInTheDocument();
    expect(screen.getAllByPlaceholderText("Name")).toHaveLength(2);
  });

  it("should show no pots message when calculating with zero amounts", () => {
    // Setup
    renderPotPage();

    // Action — calculate without entering any amounts
    fireEvent.click(screen.getByRole("button", { name: "Calculate" }));

    // Assert
    expect(screen.getByText("No pots to calculate.")).toBeInTheDocument();
  });

  it("should update player name when typing in the name input", () => {
    // Setup
    renderPotPage();
    const nameInputs = screen.getAllByPlaceholderText("Name");

    // Action
    fireEvent.change(nameInputs[0], { target: { value: "Alice" } });

    // Assert
    expect(nameInputs[0]).toHaveValue("Alice");
  });

  it("should display custom player names in calculation results", () => {
    // Setup — rename players and set amounts
    renderPotPage();
    const nameInputs = screen.getAllByPlaceholderText("Name");
    const amountInputs = screen.getAllByPlaceholderText("All-in amount");
    fireEvent.change(nameInputs[0], { target: { value: "Alice" } });
    fireEvent.change(nameInputs[1], { target: { value: "Bob" } });
    fireEvent.change(amountInputs[0], { target: { value: "300" } });
    fireEvent.change(amountInputs[1], { target: { value: "500" } });

    // Action
    fireEvent.click(screen.getByRole("button", { name: "Calculate" }));

    // Assert — names should appear in the results
    expect(screen.getByText("Alice, Bob")).toBeInTheDocument();
    expect(screen.getByText(/→ Bob/)).toBeInTheDocument();
  });

  it("should only show Clear button after calculating", () => {
    // Setup
    renderPotPage();

    // Assert — no Clear button initially
    expect(
      screen.queryByRole("button", { name: "Clear" }),
    ).not.toBeInTheDocument();

    // Action — set amounts and calculate
    const amountInputs = screen.getAllByPlaceholderText("All-in amount");
    fireEvent.change(amountInputs[0], { target: { value: "300" } });
    fireEvent.change(amountInputs[1], { target: { value: "500" } });
    fireEvent.click(screen.getByRole("button", { name: "Calculate" }));

    // Assert — Clear button now visible
    expect(screen.getByRole("button", { name: "Clear" })).toBeInTheDocument();
  });
});

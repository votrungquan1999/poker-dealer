import { fireEvent, render, screen } from "@testing-library/react";
import { ThemeProvider } from "src/components/theme/ThemeProvider";
import { ThemeToggle } from "src/components/theme/ThemeToggle";
import { beforeEach, describe, expect, it } from "vitest";

function renderThemeToggle() {
  return render(
    <ThemeProvider>
      <ThemeToggle />
    </ThemeProvider>,
  );
}

describe("Feature: Theme Toggle", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it("should show dark mode by default", () => {
    // Setup
    renderThemeToggle();

    // Assert
    expect(screen.getByText("🌙")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /Dark/ })).toBeInTheDocument();
  });

  it("should cycle to light mode when toggled from dark", () => {
    // Setup
    renderThemeToggle();

    // Action
    fireEvent.click(screen.getByRole("button"));

    // Assert
    expect(screen.getByText("☀️")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /Light/ })).toBeInTheDocument();
  });

  it("should cycle to system mode when toggled from light", () => {
    // Setup — dark → light
    renderThemeToggle();
    fireEvent.click(screen.getByRole("button"));

    // Action — light → system
    fireEvent.click(screen.getByRole("button"));

    // Assert
    expect(screen.getByText("💻")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /System/ })).toBeInTheDocument();
  });

  it("should cycle back to dark mode when toggled from system", () => {
    // Setup — dark → light → system
    renderThemeToggle();
    fireEvent.click(screen.getByRole("button")); // dark → light
    fireEvent.click(screen.getByRole("button")); // light → system

    // Action — system → dark
    fireEvent.click(screen.getByRole("button"));

    // Assert
    expect(screen.getByText("🌙")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /Dark/ })).toBeInTheDocument();
  });
});

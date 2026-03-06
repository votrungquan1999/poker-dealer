import { act, fireEvent, render, screen } from "@testing-library/react";
import { SoundSettingsProvider } from "src/components/timer/SoundSettingsContext";
import { TimerProvider } from "src/components/timer/TimerContext";
import { TimerPageContent } from "src/components/timer/TimerPage";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

function renderTimerPage() {
  return render(
    <SoundSettingsProvider>
      <TimerProvider>
        <TimerPageContent />
      </TimerProvider>
    </SoundSettingsProvider>,
  );
}

describe("Feature: Action Timer", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("should display 0:30 with a Start button in idle state", () => {
    // Setup
    renderTimerPage();

    // Assert
    expect(screen.getByText("0:30")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Start" })).toBeInTheDocument();
  });

  it("should count down after clicking Start", () => {
    // Setup
    renderTimerPage();

    // Action
    fireEvent.click(screen.getByRole("button", { name: "Start" }));
    act(() => vi.advanceTimersByTime(5000));

    // Assert — timer should show 0:2x after counting down from 0:30
    expect(screen.getByText(/0:2\d/)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Pause" })).toBeInTheDocument();
  });

  it("should show Resume and Reset when paused", () => {
    // Setup
    renderTimerPage();
    fireEvent.click(screen.getByRole("button", { name: "Start" }));
    act(() => vi.advanceTimersByTime(5000));

    // Action
    fireEvent.click(screen.getByRole("button", { name: "Pause" }));

    // Assert
    expect(screen.getByText(/0:2\d/)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Resume" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Reset" })).toBeInTheDocument();
  });

  it("should continue counting down after resuming from pause", () => {
    // Setup — start, advance, pause
    renderTimerPage();
    fireEvent.click(screen.getByRole("button", { name: "Start" }));
    act(() => vi.advanceTimersByTime(5000));
    fireEvent.click(screen.getByRole("button", { name: "Pause" }));

    // Action
    fireEvent.click(screen.getByRole("button", { name: "Resume" }));
    act(() => vi.advanceTimersByTime(10000));

    // Assert — timer should show 0:1x (advanced 15s total from 0:30)
    expect(screen.getByText(/0:1\d/)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Pause" })).toBeInTheDocument();
  });

  it("should return to idle after reset", () => {
    // Setup — start, advance, pause
    renderTimerPage();
    fireEvent.click(screen.getByRole("button", { name: "Start" }));
    act(() => vi.advanceTimersByTime(5000));
    fireEvent.click(screen.getByRole("button", { name: "Pause" }));

    // Action
    fireEvent.click(screen.getByRole("button", { name: "Reset" }));

    // Assert
    expect(screen.getByText("0:30")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Start" })).toBeInTheDocument();
  });

  it("should show 0:00 and tap-to-reset message when expired", () => {
    // Setup
    renderTimerPage();
    fireEvent.click(screen.getByRole("button", { name: "Start" }));

    // Action — advance past full duration
    act(() => vi.advanceTimersByTime(35000));

    // Assert
    expect(screen.getByText("0:00")).toBeInTheDocument();
    expect(screen.getByText("Tap anywhere to reset")).toBeInTheDocument();
  });

  it("should reset and start when tapping display area while expired", () => {
    // Setup — expire the timer
    renderTimerPage();
    fireEvent.click(screen.getByRole("button", { name: "Start" }));
    act(() => vi.advanceTimersByTime(35000));

    // Action — tap the timer display area (click bubbles up to the parent handler)
    fireEvent.click(screen.getByText("0:00"));
    act(() => vi.advanceTimersByTime(5000));

    // Assert — timer should have reset to 0:30 and started counting down
    expect(screen.getByText(/0:2\d/)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Pause" })).toBeInTheDocument();
  });

  it("should reset and restart when tapping display area while running", () => {
    // Setup — start and advance 15s
    renderTimerPage();
    fireEvent.click(screen.getByRole("button", { name: "Start" }));
    act(() => vi.advanceTimersByTime(15000));

    // Action — tap the timer display (which shows 0:1x)
    fireEvent.click(screen.getByText(/0:1\d/));
    act(() => vi.advanceTimersByTime(5000));

    // Assert — timer should have reset from 0:30 and be counting down (0:2x)
    expect(screen.getByText(/0:2\d/)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Pause" })).toBeInTheDocument();
  });

  it("should not reset when tapping display area while idle", () => {
    // Setup
    renderTimerPage();

    // Action — tap the timer display
    fireEvent.click(screen.getByText("0:30"));

    // Assert — still idle, nothing changed
    expect(screen.getByText("0:30")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Start" })).toBeInTheDocument();
  });

  it("should update display when changing duration preset while idle", () => {
    // Setup
    renderTimerPage();

    // Action
    fireEvent.click(screen.getByRole("button", { name: "15s" }));

    // Assert
    expect(screen.getByText("0:15")).toBeInTheDocument();
  });

  it("should not change time left when changing duration while running", () => {
    // Setup — start and advance 5s
    renderTimerPage();
    fireEvent.click(screen.getByRole("button", { name: "Start" }));
    act(() => vi.advanceTimersByTime(5000));

    // Action — change preset while running
    fireEvent.click(screen.getByRole("button", { name: "60s" }));

    // Assert — time left is still in the 0:2x range, not reset to 1:00
    expect(screen.getByText(/0:2\d/)).toBeInTheDocument();
  });

  it("should update display when changing duration preset while expired", () => {
    // Setup — expire the timer
    renderTimerPage();
    fireEvent.click(screen.getByRole("button", { name: "Start" }));
    act(() => vi.advanceTimersByTime(35000));

    // Action
    fireEvent.click(screen.getByRole("button", { name: "15s" }));

    // Assert
    expect(screen.getByText("0:15")).toBeInTheDocument();
  });
});

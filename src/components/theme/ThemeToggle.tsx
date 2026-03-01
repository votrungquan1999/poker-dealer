"use client";

import { useTheme } from "./ThemeProvider";

const THEME_ICONS = {
  dark: "🌙",
  light: "☀️",
  system: "💻",
} as const;

const THEME_LABELS = {
  dark: "Dark",
  light: "Light",
  system: "System",
} as const;

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      type="button"
      onClick={(e) => {
        e.stopPropagation();
        toggleTheme();
      }}
      className="flex items-center justify-center rounded-lg p-2 text-lg transition-colors text-zinc-500 dark:text-zinc-400 hover:bg-zinc-200 dark:hover:bg-zinc-800 active:scale-95"
      aria-label={`Theme: ${THEME_LABELS[theme]}. Click to switch.`}
      title={`Theme: ${THEME_LABELS[theme]}`}
    >
      {THEME_ICONS[theme]}
    </button>
  );
}

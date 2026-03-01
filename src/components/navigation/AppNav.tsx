"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ThemeToggle } from "src/components/theme/ThemeToggle";

const NAV_ITEMS = [
  { href: "/timer", label: "Timer", icon: "⏱️" },
  { href: "/pot", label: "Pot", icon: "💰" },
] as const;

export function AppNav() {
  const pathname = usePathname();

  return (
    <>
      {/* Bottom bar */}
      <nav className="nav-bottom border-t border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950">
        {NAV_ITEMS.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`
                flex flex-1 flex-col items-center justify-center gap-0.5 py-2 text-xs transition-colors min-h-[56px]
                ${isActive ? "text-black dark:text-white" : "text-zinc-400 hover:text-zinc-600 dark:text-zinc-500 dark:hover:text-zinc-300"}
              `}
            >
              <span className="text-lg">{item.icon}</span>
              <span>{item.label}</span>
            </Link>
          );
        })}
        <div className="flex items-center justify-center px-1">
          <ThemeToggle />
        </div>
      </nav>

      {/* Side rail — mobile landscape only */}
      <nav className="nav-side w-14 flex-col items-center justify-center gap-4 border-r border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950">
        {NAV_ITEMS.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`
                flex flex-col items-center justify-center gap-0.5 rounded-lg p-2 text-xs transition-colors
                ${isActive ? "text-black bg-zinc-200 dark:text-white dark:bg-zinc-800" : "text-zinc-400 hover:text-zinc-600 dark:text-zinc-500 dark:hover:text-zinc-300"}
              `}
              title={item.label}
            >
              <span className="text-lg">{item.icon}</span>
            </Link>
          );
        })}
        <ThemeToggle />
      </nav>
    </>
  );
}

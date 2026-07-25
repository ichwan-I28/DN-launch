"use client";

import { MoonIcon, SunIcon } from "@heroicons/react/24/outline";
import { useTheme } from "next-themes";

const ThemeSwitcher = () => {
  const { theme, setTheme } = useTheme();

  let currentTheme = theme;

  if (theme === "system") {
    currentTheme =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-color-scheme: dark)").matches
        ? "dark"
        : "light";
  }

  return (
    <button
      type="button"
      onClick={() => setTheme(currentTheme === "light" ? "dark" : "light")}
      aria-label="Toggle theme"
      className="grid h-10 w-10 shrink-0 place-items-center rounded-[11px] border bg-card text-foreground transition-colors hover:border-primary/50"
    >
      {currentTheme === "light" ? (
        <MoonIcon height={18} width={18} />
      ) : (
        <SunIcon height={18} width={18} />
      )}
    </button>
  );
};

export default ThemeSwitcher;

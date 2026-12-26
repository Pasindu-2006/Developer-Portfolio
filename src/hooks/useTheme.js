import { useCallback, useEffect, useState } from "react";

/**
 * Light / dark theme state.
 * - Light theme is the default to match the clean editorial UI
 * - Persists choice to localStorage
 * - Toggles `light` / `dark` class on <html>
 */
const STORAGE_KEY = "pm-portfolio-theme";

function getInitialTheme() {
  if (typeof window === "undefined") return "light";
  const saved = window.localStorage.getItem(STORAGE_KEY);
  if (saved === "dark" || saved === "light") return saved;
  return "light";
}

export function useTheme() {
  const [theme, setTheme] = useState(getInitialTheme);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove("dark", "light");
    root.classList.add(theme);
    window.localStorage.setItem(STORAGE_KEY, theme);
  }, [theme]);

  const toggleTheme = useCallback(() => {
    const root = document.documentElement;
    root.classList.add("theme-anim");
    setTheme((t) => (t === "light" ? "dark" : "light"));
    window.setTimeout(() => root.classList.remove("theme-anim"), 420);
  }, []);

  return { theme, toggleTheme };
}

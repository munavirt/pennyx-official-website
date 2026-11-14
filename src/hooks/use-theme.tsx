import { useCallback, useEffect, useState } from "react";

/**
 * Theme state. The initial theme is applied before first paint by the inline script in
 * index.html (saved choice, else the system preference); this hook only reads that result
 * after mount and persists explicit choices. Keys: "pennyx-theme" (legacy "pennypay-theme").
 */
type Theme = "light" | "dark";
const STORAGE_KEY = "pennyx-theme";

export function useTheme() {
  const [theme, setTheme] = useState<Theme>("light");

  useEffect(() => {
    setTheme(
      document.documentElement.classList.contains("dark") ? "dark" : "light",
    );
  }, []);

  const toggle = useCallback(() => {
    const next: Theme = document.documentElement.classList.contains("dark")
      ? "light"
      : "dark";
    document.documentElement.classList.toggle("dark", next === "dark");
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      /* storage unavailable: theme still applies for this visit */
    }
    setTheme(next);
  }, []);

  return { theme, toggle };
}

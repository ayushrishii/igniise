import { Moon, Sun } from "lucide-react";
import { useSyncExternalStore } from "react";
import { resolveTheme, toggleTheme, type Theme } from "~/lib/theme";

export function ThemeToggle() {
  const theme = useSyncExternalStore(
    (onChange) => {
      const media = matchMedia("(prefers-color-scheme: dark)");
      media.addEventListener("change", onChange);
      document.addEventListener("themechange", onChange);
      window.addEventListener("storage", onChange);
      return () => {
        media.removeEventListener("change", onChange);
        document.removeEventListener("themechange", onChange);
        window.removeEventListener("storage", onChange);
      };
    },
    () => resolveTheme(),
    () => "light" as Theme,
  );
  const isDark = theme === "dark";
  return (
    <button
      type="button"
      className="theme-toggle"
      onClick={() => toggleTheme(theme)}
      aria-label={`Switch to ${isDark ? "light" : "dark"} mode`}
      title={`Switch to ${isDark ? "light" : "dark"} mode`}
    >
      {isDark ? <Sun aria-hidden="true" /> : <Moon aria-hidden="true" />}
    </button>
  );
}

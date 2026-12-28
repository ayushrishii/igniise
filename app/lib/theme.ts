export type Theme = "light" | "dark";

export function systemTheme(): Theme {
  return matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

export function resolveTheme(): Theme {
  try {
    const stored = localStorage.getItem("theme");
    if (stored === "light" || stored === "dark") return stored;
  } catch {
    void 0;
  }
  return systemTheme();
}

function reflectTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme;
  document
    .querySelector('meta[name="color-scheme"]')
    ?.setAttribute("content", theme);
  document.dispatchEvent(new CustomEvent("themechange", { detail: theme }));
}

export function toggleTheme(current: Theme) {
  const next = current === "dark" ? "light" : "dark";
  const system = systemTheme();
  if (next === system) {
    try {
      localStorage.removeItem("theme");
    } catch {
      void 0;
    }
    document
      .querySelector('meta[name="color-scheme"]')
      ?.setAttribute("content", "light dark");
  } else {
    try {
      localStorage.setItem("theme", next);
    } catch {
      void 0;
    }
  }
  reflectTheme(next);
  if (next === system) {
    document
      .querySelector('meta[name="color-scheme"]')
      ?.setAttribute("content", "light dark");
  }
}

export const themeInitScript = `(()=>{try{const t=localStorage.getItem("theme");if(t==="light"||t==="dark"){document.documentElement.dataset.theme=t;document.querySelector('meta[name="color-scheme"]').content=t}}catch{}})()`;

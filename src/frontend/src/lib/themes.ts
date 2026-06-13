// ─── Theme definitions ───────────────────────────────────────────────────────
// Each theme has a light and dark variant. Values are BARE OKLCH channel strings
// (L C H) — no oklch() wrapper. tailwind.config uses oklch(var(--primary) / alpha).

export type ThemeId = "navy" | "emerald" | "ruby";
export type ColorMode = "light" | "dark";

export interface ThemeConfig {
  id: ThemeId;
  name: string;
  description: string;
  isPaid: boolean;
  /** CSS class applied to <html> for theme-specific overrides beyond base dark/light */
  cssClass?: string;
}

export const THEME_CONFIGS: Record<ThemeId, ThemeConfig> = {
  navy: {
    id: "navy",
    name: "Navy",
    description: "Deep institutional blue with gold accents",
    isPaid: false,
    cssClass: "theme-navy",
  },
  emerald: {
    id: "emerald",
    name: "Emerald",
    description: "Rich teal with jade highlights",
    isPaid: true,
    cssClass: "theme-emerald",
  },
  ruby: {
    id: "ruby",
    name: "Ruby",
    description: "Burgundy with rose highlights",
    isPaid: true,
    cssClass: "theme-ruby",
  },
};

// ─── CSS Variable maps ────────────────────────────────────────────────────────
// All values are bare OKLCH channel strings: "L C H"
export interface ThemeVars {
  "--background": string;
  "--foreground": string;
  "--card": string;
  "--card-foreground": string;
  "--popover": string;
  "--popover-foreground": string;
  "--primary": string;
  "--primary-foreground": string;
  "--secondary": string;
  "--secondary-foreground": string;
  "--muted": string;
  "--muted-foreground": string;
  "--accent": string;
  "--accent-foreground": string;
  "--destructive": string;
  "--destructive-foreground": string;
  "--border": string;
  "--input": string;
  "--ring": string;
  "--sidebar-background": string;
  "--sidebar-foreground": string;
  "--sidebar-accent": string;
  "--sidebar-accent-foreground": string;
  "--sidebar-border": string;
  "--sidebar-primary": string;
  "--sidebar-primary-foreground": string;
}

export const THEME_VARS: Record<ThemeId, Record<ColorMode, ThemeVars>> = {
  navy: {
    light: {
      "--background": "0.97 0.007 240",
      "--foreground": "0.15 0.04 240",
      "--card": "1 0 0",
      "--card-foreground": "0.15 0.04 240",
      "--popover": "1 0 0",
      "--popover-foreground": "0.15 0.04 240",
      "--primary": "0.28 0.12 245",
      "--primary-foreground": "0.97 0 0",
      "--secondary": "0.91 0.03 240",
      "--secondary-foreground": "0.28 0.12 245",
      "--muted": "0.93 0.015 240",
      "--muted-foreground": "0.48 0.04 240",
      "--accent": "0.68 0.18 198",
      "--accent-foreground": "0.12 0.06 220",
      "--destructive": "0.52 0.22 25",
      "--destructive-foreground": "0.98 0 0",
      "--border": "0.87 0.02 240",
      "--input": "0.87 0.02 240",
      "--ring": "0.68 0.18 198",
      "--sidebar-background": "0.20 0.10 245",
      "--sidebar-foreground": "0.94 0.01 240",
      "--sidebar-accent": "0.32 0.12 245",
      "--sidebar-accent-foreground": "0.97 0 0",
      "--sidebar-border": "0.30 0.10 245",
      "--sidebar-primary": "0.68 0.18 198",
      "--sidebar-primary-foreground": "0.12 0.06 220",
    },
    dark: {
      "--background": "0.13 0.012 240",
      "--foreground": "0.92 0.01 240",
      "--card": "0.17 0.012 240",
      "--card-foreground": "0.92 0.01 240",
      "--popover": "0.17 0.012 240",
      "--popover-foreground": "0.92 0.01 240",
      "--primary": "0.68 0.20 193",
      "--primary-foreground": "0.10 0.01 240",
      "--secondary": "0.22 0.02 240",
      "--secondary-foreground": "0.86 0.01 240",
      "--muted": "0.22 0.015 240",
      "--muted-foreground": "0.60 0.02 240",
      "--accent": "0.72 0.22 190",
      "--accent-foreground": "0.10 0.01 240",
      "--destructive": "0.60 0.22 25",
      "--destructive-foreground": "0.97 0 0",
      "--border": "0.26 0.02 240",
      "--input": "0.26 0.02 240",
      "--ring": "0.68 0.20 193",
      "--sidebar-background": "0.10 0.01 240",
      "--sidebar-foreground": "0.90 0.01 240",
      "--sidebar-accent": "0.20 0.018 240",
      "--sidebar-accent-foreground": "0.92 0.01 240",
      "--sidebar-border": "0.20 0.018 240",
      "--sidebar-primary": "0.68 0.20 193",
      "--sidebar-primary-foreground": "0.10 0.01 240",
    },
  },
  emerald: {
    light: {
      "--background": "0.97 0.008 155",
      "--foreground": "0.14 0.06 155",
      "--card": "1 0 0",
      "--card-foreground": "0.14 0.06 155",
      "--popover": "1 0 0",
      "--popover-foreground": "0.14 0.06 155",
      "--primary": "0.32 0.16 155",
      "--primary-foreground": "0.97 0 0",
      "--secondary": "0.90 0.04 155",
      "--secondary-foreground": "0.28 0.12 155",
      "--muted": "0.93 0.02 155",
      "--muted-foreground": "0.48 0.05 155",
      "--accent": "0.65 0.20 158",
      "--accent-foreground": "0.12 0.07 155",
      "--destructive": "0.52 0.22 25",
      "--destructive-foreground": "0.98 0 0",
      "--border": "0.87 0.02 155",
      "--input": "0.87 0.02 155",
      "--ring": "0.65 0.20 158",
      "--sidebar-background": "0.22 0.12 155",
      "--sidebar-foreground": "0.94 0.01 155",
      "--sidebar-accent": "0.32 0.14 155",
      "--sidebar-accent-foreground": "0.97 0 0",
      "--sidebar-border": "0.32 0.10 155",
      "--sidebar-primary": "0.65 0.20 158",
      "--sidebar-primary-foreground": "0.12 0.07 155",
    },
    dark: {
      "--background": "0.12 0.015 155",
      "--foreground": "0.92 0.01 155",
      "--card": "0.16 0.014 155",
      "--card-foreground": "0.92 0.01 155",
      "--popover": "0.16 0.014 155",
      "--popover-foreground": "0.92 0.01 155",
      "--primary": "0.68 0.22 158",
      "--primary-foreground": "0.10 0.01 155",
      "--secondary": "0.20 0.02 155",
      "--secondary-foreground": "0.86 0.01 155",
      "--muted": "0.20 0.015 155",
      "--muted-foreground": "0.58 0.03 155",
      "--accent": "0.72 0.22 158",
      "--accent-foreground": "0.10 0.01 155",
      "--destructive": "0.60 0.22 25",
      "--destructive-foreground": "0.97 0 0",
      "--border": "0.24 0.02 155",
      "--input": "0.24 0.02 155",
      "--ring": "0.68 0.22 158",
      "--sidebar-background": "0.09 0.012 155",
      "--sidebar-foreground": "0.90 0.01 155",
      "--sidebar-accent": "0.18 0.018 155",
      "--sidebar-accent-foreground": "0.92 0.01 155",
      "--sidebar-border": "0.18 0.018 155",
      "--sidebar-primary": "0.68 0.22 158",
      "--sidebar-primary-foreground": "0.10 0.01 155",
    },
  },
  ruby: {
    light: {
      "--background": "0.97 0.007 10",
      "--foreground": "0.15 0.05 10",
      "--card": "1 0 0",
      "--card-foreground": "0.15 0.05 10",
      "--popover": "1 0 0",
      "--popover-foreground": "0.15 0.05 10",
      "--primary": "0.40 0.18 10",
      "--primary-foreground": "0.97 0 0",
      "--secondary": "0.91 0.03 10",
      "--secondary-foreground": "0.30 0.15 10",
      "--muted": "0.93 0.02 10",
      "--muted-foreground": "0.50 0.05 10",
      "--accent": "0.62 0.22 5",
      "--accent-foreground": "0.14 0.06 5",
      "--destructive": "0.52 0.22 25",
      "--destructive-foreground": "0.98 0 0",
      "--border": "0.87 0.02 10",
      "--input": "0.87 0.02 10",
      "--ring": "0.62 0.22 5",
      "--sidebar-background": "0.28 0.14 10",
      "--sidebar-foreground": "0.94 0.01 10",
      "--sidebar-accent": "0.38 0.16 10",
      "--sidebar-accent-foreground": "0.97 0 0",
      "--sidebar-border": "0.36 0.12 10",
      "--sidebar-primary": "0.62 0.22 5",
      "--sidebar-primary-foreground": "0.14 0.06 5",
    },
    dark: {
      "--background": "0.12 0.014 10",
      "--foreground": "0.92 0.01 10",
      "--card": "0.16 0.014 10",
      "--card-foreground": "0.92 0.01 10",
      "--popover": "0.16 0.014 10",
      "--popover-foreground": "0.92 0.01 10",
      "--primary": "0.66 0.22 5",
      "--primary-foreground": "0.10 0.01 10",
      "--secondary": "0.20 0.02 10",
      "--secondary-foreground": "0.86 0.01 10",
      "--muted": "0.20 0.016 10",
      "--muted-foreground": "0.58 0.03 10",
      "--accent": "0.70 0.22 0",
      "--accent-foreground": "0.10 0.01 10",
      "--destructive": "0.60 0.22 25",
      "--destructive-foreground": "0.97 0 0",
      "--border": "0.24 0.02 10",
      "--input": "0.24 0.02 10",
      "--ring": "0.66 0.22 5",
      "--sidebar-background": "0.09 0.012 10",
      "--sidebar-foreground": "0.90 0.01 10",
      "--sidebar-accent": "0.18 0.018 10",
      "--sidebar-accent-foreground": "0.92 0.01 10",
      "--sidebar-border": "0.18 0.018 10",
      "--sidebar-primary": "0.66 0.22 5",
      "--sidebar-primary-foreground": "0.10 0.01 10",
    },
  },
};

/**
 * Apply a theme + color mode to the document root.
 * Sets all CSS custom properties and toggles the `.dark` class.
 */
export function applyTheme(themeId: ThemeId, mode: ColorMode): void {
  const vars = THEME_VARS[themeId]?.[mode];
  if (!vars) return;

  const root = document.documentElement;

  for (const [key, value] of Object.entries(vars)) {
    root.style.setProperty(key, value);
  }

  // Sidebar alias
  root.style.setProperty("--sidebar", vars["--sidebar-background"]);
  root.style.setProperty("--sidebar-ring", vars["--ring"]);

  // Theme CSS class — remove old theme classes, add new one
  for (const id of ["navy", "emerald", "ruby"] as ThemeId[]) {
    root.classList.remove(`theme-${id}`);
  }
  root.classList.add(`theme-${themeId}`);

  // Dark mode class
  if (mode === "dark") {
    root.classList.add("dark");
  } else {
    root.classList.remove("dark");
  }

  // Force a layout flush so browser picks up all variable changes immediately
  void root.offsetHeight;
}

/**
 * Get the swatch color for a theme chip preview.
 * Returns an OKLCH value string for the primary color.
 */
export function getThemeSwatch(themeId: ThemeId, mode: ColorMode): string {
  const primary = THEME_VARS[themeId]?.[mode]?.["--primary"] ?? "0.28 0.12 245";
  return `oklch(${primary})`;
}

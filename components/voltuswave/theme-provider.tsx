"use client";

import {
  createContext,
  useContext,
  useState,
  useEffect,
  type ReactNode,
} from "react";
import { Sun, Moon, Monitor } from "lucide-react";

export type Theme = "light" | "dark";
export type ColorPreset = "default" | "red" | "orange" | "yellow" | "green" | "rose" | "blue" | "violet";

interface ThemeContextType {
  theme: Theme;
  setTheme: (t: Theme) => void;
  colorPreset: ColorPreset;
  setColorPreset: (c: ColorPreset) => void;
}

const ThemeContext = createContext<ThemeContextType>({
  theme: "light",
  setTheme: () => { },
  colorPreset: "default",
  setColorPreset: () => { },
});

export function useTheme() {
  return useContext(ThemeContext);
}

export function VoltusThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>("light");
  const [colorPreset, setColorPreset] = useState<ColorPreset>("default");

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    document.documentElement.setAttribute("data-color-preset", colorPreset);
  }, [theme, colorPreset]);

  return (
    <ThemeContext.Provider value={{ theme, setTheme, colorPreset, setColorPreset }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const themes: { key: Theme; icon: typeof Sun; label: string }[] = [
    { key: "light", icon: Sun, label: "Light" },
    { key: "dark", icon: Moon, label: "Dark" }
  ];

  if (!mounted) {
    return (
      <div className="fixed top-4 right-4 z-50 flex items-center gap-1.5 rounded-full px-2 py-1.5" style={{ background: 'var(--glass-bg)', backdropFilter: 'blur(12px)', border: '1px solid var(--glass-border)' }}>
        {themes.map((t) => {
          const Icon = t.icon;
          return (
            <div
              key={t.key}
              className="relative flex h-9 w-9 items-center justify-center rounded-full"
            >
              <Icon className="h-4 w-4 relative z-10" style={{ color: 'var(--foreground)' }} />
            </div>
          );
        })}
      </div>
    );
  }

  return (
    <div className="fixed top-4 right-4 z-50 flex items-center gap-1.5 rounded-full px-2 py-1.5" style={{ background: 'var(--glass-bg)', backdropFilter: 'blur(12px)', border: '1px solid var(--glass-border)' }}>
      {themes.map((t) => {
        const Icon = t.icon;
        return (
          <button
            key={t.key}
            onClick={() => setTheme(t.key)}
            aria-label={`Switch to ${t.label} theme`}
            className="relative flex h-9 w-9 items-center justify-center rounded-full transition-all duration-200 hover:scale-110"
            style={{
              background: theme === t.key ? 'var(--accent)' : 'transparent',
              boxShadow: theme === t.key ? '0 0 12px var(--glow-accent)' : 'none',
            }}
          >
            <Icon className="h-4 w-4 relative z-10" style={{ color: theme === t.key ? 'var(--accent-foreground)' : 'var(--foreground)' }} />
          </button>
        );
      })}
    </div>
  );
}

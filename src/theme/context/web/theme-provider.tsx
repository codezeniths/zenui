"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

import {
  DEFAULT_THEME,
  isThemeId,
  isThemeMode,
  type ResolvedMode,
  type ThemeId,
  type ThemeMode,
  type ThemeStorageAdapter,
} from "../../types.js";

export interface WebThemeContextValue {
  theme: ThemeId;
  mode: ThemeMode;
  resolvedMode: ResolvedMode;
  setTheme: (theme: ThemeId) => void;
  setMode: (mode: ThemeMode) => void;
  toggleMode: () => void;
}

const WebThemeContext = createContext<WebThemeContextValue | null>(null);

export interface WebThemeProviderProps {
  children: ReactNode;
  defaultTheme?: ThemeId;
  defaultMode?: ThemeMode;
  storageKey?: string;
  themeStorageKey?: string;
  storage?: ThemeStorageAdapter;
  enableSystem?: boolean;
  onModeChange?: (resolved: ResolvedMode, mode: ThemeMode) => void;
  onThemeChange?: (theme: ThemeId) => void;
}

function getDefaultStorage(): ThemeStorageAdapter | undefined {
  if (typeof window === "undefined") return undefined;
  return window.localStorage;
}

function getSystemMode(): ResolvedMode {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
    return "light";
  }
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

export function WebThemeProvider({
  children,
  defaultTheme = DEFAULT_THEME,
  defaultMode = "system",
  storageKey = "codezeniths-theme-mode",
  themeStorageKey = "codezeniths-theme",
  storage,
  enableSystem = true,
  onModeChange,
  onThemeChange,
}: WebThemeProviderProps) {
  const store = storage ?? getDefaultStorage();

  const [theme, setThemeState] = useState<ThemeId>(() => {
    const saved = store?.getItem(themeStorageKey);
    return isThemeId(saved) ? saved : defaultTheme;
  });

  const [mode, setModeState] = useState<ThemeMode>(() => {
    const saved = store?.getItem(storageKey);
    return isThemeMode(saved) ? saved : defaultMode;
  });

  const [systemMode, setSystemMode] = useState<ResolvedMode>(() =>
    enableSystem ? getSystemMode() : "light"
  );

  useEffect(() => {
    if (!enableSystem || typeof window === "undefined" || typeof window.matchMedia !== "function") {
      return;
    }
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const listener = (event: MediaQueryListEvent) => {
      setSystemMode(event.matches ? "dark" : "light");
    };
    mq.addEventListener("change", listener);
    return () => mq.removeEventListener("change", listener);
  }, [enableSystem]);

  const resolvedMode: ResolvedMode = mode === "system" ? systemMode : mode;

  useEffect(() => {
    if (typeof document === "undefined") return;
    const root = document.documentElement;
    root.setAttribute("data-theme", theme);
    root.classList.toggle("dark", resolvedMode === "dark");
    root.style.colorScheme = resolvedMode;
  }, [theme, resolvedMode]);

  const setTheme = useCallback(
    (next: ThemeId) => {
      setThemeState(next);
      store?.setItem(themeStorageKey, next);
      onThemeChange?.(next);
    },
    [store, themeStorageKey, onThemeChange]
  );

  const setMode = useCallback(
    (next: ThemeMode) => {
      setModeState(next);
      store?.setItem(storageKey, next);
      const nextResolved: ResolvedMode = next === "system" ? getSystemMode() : next;
      onModeChange?.(nextResolved, next);
    },
    [store, storageKey, onModeChange]
  );

  const toggleMode = useCallback(() => {
    setMode(resolvedMode === "dark" ? "light" : "dark");
  }, [resolvedMode, setMode]);

  const value = useMemo<WebThemeContextValue>(
    () => ({ theme, mode, resolvedMode, setTheme, setMode, toggleMode }),
    [theme, mode, resolvedMode, setTheme, setMode, toggleMode]
  );

  return <WebThemeContext.Provider value={value}>{children}</WebThemeContext.Provider>;
}

export function useTheme(): WebThemeContextValue {
  const ctx = useContext(WebThemeContext);
  if (!ctx) {
    throw new Error("useTheme must be used within WebThemeProvider");
  }
  return ctx;
}

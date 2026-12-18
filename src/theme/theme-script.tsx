import {
  DEFAULT_THEME,
  MODE_KEY,
  THEME_IDS,
  THEME_KEY,
  type ThemeId,
  type ThemeMode,
} from "./themes.js";

interface ThemeScriptProps {
  nonce?: string;
  defaultTheme?: ThemeId;
  defaultMode?: ThemeMode;
  themeStorageKey?: string;
  storageKey?: string;
  enableSystem?: boolean;
}

/** Render before the page body when using localStorage. */
export function ThemeScript({
  nonce,
  defaultTheme = DEFAULT_THEME,
  defaultMode = "system",
  themeStorageKey = THEME_KEY,
  storageKey = MODE_KEY,
  enableSystem = true,
}: ThemeScriptProps) {
  const args = JSON.stringify([
    THEME_IDS,
    defaultTheme,
    defaultMode,
    themeStorageKey,
    storageKey,
    enableSystem,
  ]).replaceAll("<", "\\u003c");
  const code = `(([ids,theme,mode,tk,mk,system])=>{
    const root=document.documentElement;
    try {
      const t=localStorage.getItem(tk), m=localStorage.getItem(mk);
      if(ids.includes(t)) theme=t;
      if(["light","dark","system"].includes(m)) mode=m;
    } catch {}
    const dark=mode==="dark" || (mode==="system" && system && !!window.matchMedia?.("(prefers-color-scheme: dark)").matches);
    root.dataset.theme=theme;
    root.classList.toggle("dark",dark);
    root.style.colorScheme=dark?"dark":"light";
  })(${args})`;
  return <script nonce={nonce} dangerouslySetInnerHTML={{ __html: code }} />;
}

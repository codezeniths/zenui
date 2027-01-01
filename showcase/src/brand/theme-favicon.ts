import { SYMBOL_GRADIENT, SYMBOL_PATHS } from "./vererafy-logo";

export type BrandFaviconMode = "light" | "dark" | "system";

export interface FaviconPalette {
  bg: string;
  border: string;
  r0: string;
  g0: string;
  g1: string;
  g2: string;
  g3: string;
  g4: string;
  r1: string;
  r2: string;
}

const FAVICON_TOKENS = [
  "--layer-0",
  "--line",
  "--logo-r0",
  "--logo-g0",
  "--logo-g1",
  "--logo-g2",
  "--logo-g3",
  "--logo-g4",
  "--logo-r1",
  "--logo-r2",
] as const;

type FaviconToken = (typeof FAVICON_TOKENS)[number];

let sharedCanvas: HTMLCanvasElement | null = null;
let sharedCtx: CanvasRenderingContext2D | null = null;

function getColorContext(): CanvasRenderingContext2D | null {
  if (typeof document === "undefined") return null;
  if (!sharedCanvas) {
    sharedCanvas = document.createElement("canvas");
    sharedCanvas.width = 1;
    sharedCanvas.height = 1;
    sharedCtx = sharedCanvas.getContext("2d", { willReadFrequently: true });
  }
  return sharedCtx;
}

function toHex(value: string): { hex: string; alpha: number } | null {
  const trimmed = value.trim();
  if (!trimmed) return null;

  const ctx = getColorContext();
  if (!ctx) return null;

  // Rasterize any CSS Color 4 value (hex, rgb, oklch, oklab, color-mix) into sRGB bytes.
  ctx.clearRect(0, 0, 1, 1);
  ctx.fillStyle = "rgba(0,0,0,0)";
  ctx.fillStyle = trimmed;
  ctx.fillRect(0, 0, 1, 1);

  const data = ctx.getImageData(0, 0, 1, 1).data;
  const r = data[0] ?? 0;
  const g = data[1] ?? 0;
  const b = data[2] ?? 0;
  const a = data[3] ?? 0;

  const hex =
    "#" +
    [r, g, b].map((channel) => channel.toString(16).padStart(2, "0")).join("");
  return { hex, alpha: a / 255 };
}

function readPaletteFromScope(scopeEl: HTMLElement): FaviconPalette | null {
  const style = window.getComputedStyle(scopeEl);
  const resolved: Partial<Record<FaviconToken, { hex: string; alpha: number }>> =
    {};

  for (const token of FAVICON_TOKENS) {
    const raw = style.getPropertyValue(token);
    const parsed = toHex(raw);
    if (parsed) {
      resolved[token] = parsed;
    }
  }

  const bg = resolved["--layer-0"];
  const border = resolved["--line"];
  const r0 = resolved["--logo-r0"];
  const g0 = resolved["--logo-g0"];
  const g1 = resolved["--logo-g1"];
  const g2 = resolved["--logo-g2"];
  const g3 = resolved["--logo-g3"];
  const g4 = resolved["--logo-g4"];
  const r1 = resolved["--logo-r1"];
  const r2 = resolved["--logo-r2"];

  if (!bg || bg.alpha === 0 || !g0 || g0.alpha === 0) {
    return null;
  }

  return {
    bg: bg.hex,
    border: border?.hex ?? bg.hex,
    r0: r0?.hex ?? g0.hex,
    g0: g0.hex,
    g1: g1?.hex ?? g0.hex,
    g2: g2?.hex ?? g0.hex,
    g3: g3?.hex ?? g0.hex,
    g4: g4?.hex ?? g0.hex,
    r1: r1?.hex ?? g0.hex,
    r2: r2?.hex ?? g0.hex,
  };
}

function renderGradientDefs(prefix: string, p: FaviconPalette): string {
  const { linear, r0, r1, r2 } = SYMBOL_GRADIENT;
  return [
    `<linearGradient id="${prefix}-g" gradientUnits="userSpaceOnUse" x1="${linear.x1}" y1="${linear.y1}" x2="${linear.x2}" y2="${linear.y2}">`,
    `<stop offset="0" stop-color="${p.g0}"/>`,
    `<stop offset="0.25" stop-color="${p.g1}"/>`,
    `<stop offset="0.5" stop-color="${p.g2}"/>`,
    `<stop offset="0.75" stop-color="${p.g3}"/>`,
    `<stop offset="1" stop-color="${p.g4}"/>`,
    `</linearGradient>`,
    `<radialGradient id="${prefix}-r0" gradientUnits="userSpaceOnUse" cx="${r0.cx}" cy="${r0.cy}" r="${r0.r}">`,
    `<stop offset="0" stop-color="${p.r0}" stop-opacity="0.9"/>`,
    `<stop offset="0.35" stop-color="${p.r0}" stop-opacity="0.702"/>`,
    `<stop offset="0.7" stop-color="${p.r0}" stop-opacity="0.234"/>`,
    `<stop offset="1" stop-color="${p.r0}" stop-opacity="0"/>`,
    `</radialGradient>`,
    `<radialGradient id="${prefix}-r1" gradientUnits="userSpaceOnUse" cx="${r1.cx}" cy="${r1.cy}" r="${r1.r}">`,
    `<stop offset="0" stop-color="${p.r1}" stop-opacity="0.8"/>`,
    `<stop offset="0.35" stop-color="${p.r1}" stop-opacity="0.624"/>`,
    `<stop offset="0.7" stop-color="${p.r1}" stop-opacity="0.208"/>`,
    `<stop offset="1" stop-color="${p.r1}" stop-opacity="0"/>`,
    `</radialGradient>`,
    `<radialGradient id="${prefix}-r2" gradientUnits="userSpaceOnUse" cx="${r2.cx}" cy="${r2.cy}" r="${r2.r}">`,
    `<stop offset="0" stop-color="${p.r2}" stop-opacity="0.95"/>`,
    `<stop offset="0.35" stop-color="${p.r2}" stop-opacity="0.741"/>`,
    `<stop offset="0.7" stop-color="${p.r2}" stop-opacity="0.247"/>`,
    `<stop offset="1" stop-color="${p.r2}" stop-opacity="0"/>`,
    `</radialGradient>`,
  ].join("");
}

function renderBadgeLayer(
  prefix: string,
  p: FaviconPalette,
  className?: string,
): string {
  const { x, y, width, height } = SYMBOL_GRADIENT.maskRect;
  const cls = className ? ` class="${className}"` : "";
  return [
    `<g${cls}>`,
    `<rect x="8" y="8" width="304" height="304" rx="68" fill="${p.bg}" stroke="${p.border}" stroke-width="12"/>`,
    `<g transform="translate(25.6 25.6) scale(1.12)">`,
    `<g mask="url(#fav-m)">`,
    `<rect x="${x}" y="${y}" width="${width}" height="${height}" fill="url(#${prefix}-g)"/>`,
    `<rect x="${x}" y="${y}" width="${width}" height="${height}" fill="url(#${prefix}-r0)"/>`,
    `<rect x="${x}" y="${y}" width="${width}" height="${height}" fill="url(#${prefix}-r1)"/>`,
    `<rect x="${x}" y="${y}" width="${width}" height="${height}" fill="url(#${prefix}-r2)"/>`,
    `</g>`,
    `</g>`,
    `</g>`,
  ].join("");
}

export function buildThemeFaviconSvg(
  light: FaviconPalette,
  dark?: FaviconPalette,
): string {
  const { maskRect } = SYMBOL_GRADIENT;
  const maskPaths = SYMBOL_PATHS.map(
    (d) => `<path d="${d}" fill="#FFFFFF"/>`,
  ).join("");
  const maskDef = `<mask id="fav-m" maskUnits="userSpaceOnUse" x="${maskRect.x}" y="${maskRect.y}" width="${maskRect.width}" height="${maskRect.height}"><svg x="0" y="0" width="240" height="240" viewBox="0 0 2560 3640" preserveAspectRatio="xMidYMid meet">${maskPaths}</svg></mask>`;

  if (dark) {
    const style = `<style>.fav-d{display:none}@media(prefers-color-scheme:dark){.fav-l{display:none}.fav-d{display:inline}}</style>`;
    return [
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 320" width="320" height="320">`,
      style,
      `<defs>${renderGradientDefs("l", light)}${renderGradientDefs("d", dark)}${maskDef}</defs>`,
      renderBadgeLayer("l", light, "fav-l"),
      renderBadgeLayer("d", dark, "fav-d"),
      `</svg>`,
    ].join("");
  }

  return [
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 320" width="320" height="320">`,
    `<defs>${renderGradientDefs("f", light)}${maskDef}</defs>`,
    renderBadgeLayer("f", light),
    `</svg>`,
  ].join("");
}

function ensureFaviconLink(): HTMLLinkElement {
  let link = document.querySelector<HTMLLinkElement>(
    'link#app-favicon, link[rel="icon"]',
  );
  if (!link) {
    link = document.createElement("link");
    link.id = "app-favicon";
    link.rel = "icon";
    document.head.appendChild(link);
  }
  link.type = "image/svg+xml";
  return link;
}

/**
 * Resolves the active theme & mode tokens via getComputedStyle + 1x1 canvas
 * (zero runtime color-library dependency) and updates `<link rel="icon">`.
 */
export function syncThemeFavicon(
  themeId: string,
  mode: BrandFaviconMode,
): boolean {
  if (typeof document === "undefined") return false;

  const probe = (isDark: boolean): FaviconPalette | null => {
    const el = document.createElement("div");
    el.setAttribute("data-theme", themeId);
    if (isDark) el.className = "dark";
    el.style.position = "fixed";
    el.style.left = "-9999px";
    el.style.top = "-9999px";
    el.style.visibility = "hidden";
    el.style.pointerEvents = "none";
    document.body.appendChild(el);
    try {
      return readPaletteFromScope(el);
    } finally {
      document.body.removeChild(el);
    }
  };

  let svg: string;
  if (mode === "system") {
    const light = probe(false);
    const dark = probe(true);
    if (!light) return false;
    svg = buildThemeFaviconSvg(light, dark ?? undefined);
  } else {
    const palette = probe(mode === "dark");
    if (!palette) return false;
    svg = buildThemeFaviconSvg(palette);
  }

  const link = ensureFaviconLink();
  link.href = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
  return true;
}

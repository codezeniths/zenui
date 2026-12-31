"use client";

import * as React from "react";

import { Button } from "#components/primitives/button";
import { cn } from "#lib/cn";

import {
  FLUID_LIQUID_TOGGLE_SIZE_PX,
  type FluidLiquidToggleAccent,
  type FluidLiquidToggleVariantProps,
  fluidLiquidToggleVariants,
} from "./_fluid-liquid-toggle-variants";
import { resolveTokenHex, resolveTokenRgb } from "./_fluid-shader";
import { useFluidThemeTransition } from "./_use-fluid-theme-transition";

/* =============================================================================
   Geometry & Tendril Path Constants (SVG units: 1em = 30 units, track = 360x170)
   ============================================================================= */

const CY = 85;
const R = 90;
const BALL = 58;
const CX = Array.from({ length: 7 }, (_, i) => 85 + i * 31.667);
const JIT = [-3, 3, -2.5, 3, -3, 2.5, 0];

const CLAWS = [
  "M285 40 C310 8 348 -6 376 20",
  "M300 62 C335 40 366 48 388 64",
  "M305 85 C340 82 372 92 396 108",
  "M300 110 C335 120 360 138 382 156",
  "M285 132 C305 164 336 182 374 174",
];

interface TendrilStrand {
  pts: [number, number][];
  w: number;
  amp: number;
  speed: number;
  grow?: boolean;
}

const STRANDS: TendrilStrand[] = [
  {
    pts: [
      [40, 52],
      [68, 32],
      [106, 34],
      [136, 52],
      [168, 60],
      [200, 58],
    ],
    w: 5.2,
    amp: 5,
    speed: 0.8,
  },
  {
    pts: [
      [36, 71],
      [66, 57],
      [98, 67],
      [130, 81],
      [164, 88],
      [202, 86],
    ],
    w: 5.2,
    amp: 5.5,
    speed: 0.7,
  },
  {
    pts: [
      [44, 98],
      [78, 86],
      [104, 100],
      [134, 114],
      [168, 124],
      [206, 122],
    ],
    w: 5.2,
    amp: 6,
    speed: 0.65,
  },
  {
    pts: [
      [56, 32],
      [49, 56],
      [57, 84],
      [50, 108],
      [58, 130],
    ],
    w: 4.2,
    amp: 3.5,
    speed: 0.9,
  },
  {
    pts: [
      [112, 40],
      [130, 28],
      [154, 30],
      [178, 44],
    ],
    w: 3.2,
    amp: 5,
    speed: 1.1,
    grow: true,
  },
  {
    pts: [
      [22, 84],
      [48, 86],
      [70, 80],
      [94, 70],
    ],
    w: 3.6,
    amp: 4,
    speed: 1.0,
    grow: true,
  },
  {
    pts: [
      [120, 98],
      [140, 108],
      [160, 104],
      [182, 112],
    ],
    w: 3,
    amp: 5,
    speed: 1.2,
    grow: true,
  },
];

function strandPath(s: TendrilStrand, t: number, k: number): string {
  const n = s.pts.length;
  const points: [number, number][] = s.pts.map(([x, y], i) => {
    const f = 0.3 + 0.7 * (i / (n - 1));
    const a = s.amp * f;
    const ph = k * 1.9 + i * 0.8;
    return [
      x + a * Math.sin(t * s.speed + ph),
      y + a * 0.8 * Math.cos(t * s.speed * 0.83 + ph * 1.3),
    ];
  });
  const f1 = (v: number) => v.toFixed(1);
  const first = points[0];
  if (!first) return "M0 0";
  let d = `M${f1(first[0])} ${f1(first[1])}`;
  for (let i = 0; i < n - 1; i++) {
    const p0 = points[Math.max(0, i - 1)] ?? first;
    const p1 = points[i] ?? first;
    const p2 = points[i + 1] ?? first;
    const p3 = points[Math.min(n - 1, i + 2)] ?? first;
    d += ` C${f1(p1[0] + (p2[0] - p0[0]) / 6)} ${f1(p1[1] + (p2[1] - p0[1]) / 6)} ${f1(p2[0] - (p3[0] - p1[0]) / 6)} ${f1(p2[1] - (p3[1] - p1[1]) / 6)} ${f1(p2[0])} ${f1(p2[1])}`;
  }
  return d;
}

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);
const floodEase = (u: number) => 1 - Math.pow(1 - u, 2.4);

type Kind = "ink" | "pearl";

interface LayerEls {
  c: (SVGCircleElement | null)[];
  claws: (SVGPathElement | null)[];
  veins: (SVGPathElement | null)[];
  drips: (SVGCircleElement | null)[];
  knob: SVGGElement | null;
  sheen: SVGEllipseElement | null;
}

const newLayer = (): LayerEls => ({
  c: [],
  claws: [],
  veins: [],
  drips: [],
  knob: null,
  sheen: null,
});

const setAttr = (
  el: Element | null | undefined,
  name: string,
  v: number | string,
) => {
  el?.setAttribute(name, typeof v === "number" ? v.toFixed(2) : v);
};

function paintLayer(
  layerEls: LayerEls,
  p: number,
  t: number,
  inset = 0,
  sheenPeak = 0.1,
) {
  for (let i = 0; i < 7; i++) {
    setAttr(
      layerEls.c[i],
      "r",
      (R - inset) * easeOut(clamp((p - (6 - i) * 0.085) / 0.45)),
    );
    setAttr(
      layerEls.c[i],
      "cy",
      CY + (JIT[i] ?? 0) + (p > 0.9 ? Math.sin(t * 0.9 + i * 1.7) * 1.4 : 0),
    );
  }
  const vis = clamp((p - 0.74) / 0.24);
  const swell = 1 + 0.12 * Math.sin(t * 1.3);
  setAttr(layerEls.drips[0], "r", 11 * vis * swell);
  setAttr(layerEls.drips[1], "r", 6 * vis * (2 - swell));

  const reach = clamp(p / 0.16) * (1 - clamp((p - 0.3) / 0.3));
  layerEls.claws.forEach((c) => {
    if (!c) return;
    c.style.strokeDasharray = `${reach.toFixed(3)} 1`;
    c.style.strokeOpacity = reach < 0.01 ? "0" : "1";
  });

  const vp = clamp((p - 0.38) / 0.5);
  if (vp > 0.001) {
    STRANDS.forEach((st, i) => {
      const v = layerEls.veins[i];
      if (!v) return;
      const live = st.grow
        ? clamp(0.55 + 0.6 * Math.sin(t * 0.45 + i * 2.1))
        : 0.95 + 0.05 * Math.sin(t * 0.5 + i);
      const len = vp * live;
      setAttr(v, "d", strandPath(st, t, i));
      v.style.strokeDasharray = `${len.toFixed(3)} 1`;
      v.style.strokeOpacity = len < 0.01 ? "0" : "1";
    });
  } else {
    layerEls.veins.forEach((v) => {
      if (v) v.style.strokeOpacity = "0";
    });
  }

  setAttr(layerEls.knob, "opacity", clamp((p - 0.5) / 0.3));
  setAttr(layerEls.sheen, "opacity", sheenPeak * clamp((p - 0.4) / 0.4));
}

const ACCENT_TOKEN_MAP: Record<
  FluidLiquidToggleAccent,
  {
    cssVar: string;
    token: string;
    secondaryToken: string;
    secondaryVar: string;
  }
> = {
  primary: {
    cssVar: "var(--primary)",
    token: "--primary",
    secondaryToken: "--secondary-ink",
    secondaryVar: "var(--secondary-ink)",
  },
  secondary: {
    cssVar: "var(--secondary-ink)",
    token: "--secondary-ink",
    secondaryToken: "--primary",
    secondaryVar: "var(--primary)",
  },
  success: {
    cssVar: "var(--success)",
    token: "--success",
    secondaryToken: "--teal",
    secondaryVar: "var(--teal)",
  },
  warning: {
    cssVar: "var(--warning)",
    token: "--warning",
    secondaryToken: "--orange",
    secondaryVar: "var(--orange)",
  },
  info: {
    cssVar: "var(--info)",
    token: "--info",
    secondaryToken: "--cyan",
    secondaryVar: "var(--cyan)",
  },
  destructive: {
    cssVar: "var(--destructive)",
    token: "--destructive",
    secondaryToken: "--rose",
    secondaryVar: "var(--rose)",
  },
  rose: {
    cssVar: "var(--rose)",
    token: "--rose",
    secondaryToken: "--violet",
    secondaryVar: "var(--violet)",
  },
  orange: {
    cssVar: "var(--orange)",
    token: "--orange",
    secondaryToken: "--amber",
    secondaryVar: "var(--amber)",
  },
  amber: {
    cssVar: "var(--amber)",
    token: "--amber",
    secondaryToken: "--warning",
    secondaryVar: "var(--warning)",
  },
  gold: {
    cssVar: "var(--gold)",
    token: "--gold",
    secondaryToken: "--amber",
    secondaryVar: "var(--amber)",
  },
  olive: {
    cssVar: "var(--olive)",
    token: "--olive",
    secondaryToken: "--emerald",
    secondaryVar: "var(--emerald)",
  },
  emerald: {
    cssVar: "var(--emerald)",
    token: "--emerald",
    secondaryToken: "--teal",
    secondaryVar: "var(--teal)",
  },
  teal: {
    cssVar: "var(--teal)",
    token: "--teal",
    secondaryToken: "--cyan",
    secondaryVar: "var(--cyan)",
  },
  cyan: {
    cssVar: "var(--cyan)",
    token: "--cyan",
    secondaryToken: "--indigo",
    secondaryVar: "var(--indigo)",
  },
  indigo: {
    cssVar: "var(--indigo)",
    token: "--indigo",
    secondaryToken: "--violet",
    secondaryVar: "var(--violet)",
  },
  violet: {
    cssVar: "var(--violet)",
    token: "--violet",
    secondaryToken: "--fuchsia",
    secondaryVar: "var(--fuchsia)",
  },
  fuchsia: {
    cssVar: "var(--fuchsia)",
    token: "--fuchsia",
    secondaryToken: "--rose",
    secondaryVar: "var(--rose)",
  },
};

function lum(rgb: readonly [number, number, number]): number {
  return 0.2126 * rgb[0] + 0.7152 * rgb[1] + 0.0722 * rgb[2];
}

interface ResolvedLiquidPalette {
  inkSolid: string;
  inkMid: string;
  inkTop: string;
  pearlTop: string;
  pearlMid: string;
  pearlBottom: string;
  pearlEdge: string;
  pearlClaw: string;
  pearlShadeMatrix: string;
  specular: string;
  secondarySpecular: string;
  diffuse: string;
  veinStroke: string;
  shadowFill: string;
}

const DEFAULT_PEARL_SHADE_MATRIX =
  "0 0 0 0 0.34  0 0 0 0 0.34  0 0 0 0 0.48  -1.5 0 0 0 1.5";

const INITIAL_LIQUID_PALETTE: ResolvedLiquidPalette = {
  inkSolid: "var(--foreground)",
  inkMid: "var(--foreground)",
  inkTop: "var(--foreground-muted)",
  pearlTop: "var(--background)",
  pearlMid: "var(--inset)",
  pearlBottom: "var(--inset)",
  pearlEdge: "var(--line)",
  pearlClaw: "var(--inset)",
  pearlShadeMatrix: DEFAULT_PEARL_SHADE_MATRIX,
  specular: "currentColor",
  secondarySpecular: "currentColor",
  diffuse: "currentColor",
  veinStroke: "var(--background)",
  shadowFill: "var(--foreground)",
};

export interface FluidLiquidToggleProps
  extends
    Omit<React.ComponentProps<"button">, "children">,
    FluidLiquidToggleVariantProps {
  /**
   * Accent color role when `variant="chromatic"`.
   * @defaultValue "primary"
   */
  accent?: FluidLiquidToggleAccent | undefined;

  /**
   * Triggers the full-viewport liquid wavefront transition via View Transitions API
   * when supported and motion is allowed.
   * @defaultValue true
   */
  viewTransition?: boolean | undefined;

  /**
   * Duration of the viewport wavefront transition in milliseconds.
   * @defaultValue 750
   */
  transitionDuration?: number | undefined;

  /**
   * Optional callback invoked after toggling theme state.
   */
  onThemeToggle?: ((isDark: boolean) => void) | undefined;
}

/**
 * Dual-liquid SVG goo-filter and relief-lighting theme toggle.
 * Dark mode pours ink fluid from the right; light mode pours pearl fluid from the left.
 */
export function FluidLiquidToggle({
  className,
  variant = "monochrome",
  size = "md",
  accent = "primary",
  viewTransition = true,
  transitionDuration = 750,
  onClick,
  onThemeToggle,
  style,
  ref,
  ...props
}: FluidLiquidToggleProps) {
  const {
    isDark,
    themeKey,
    prefersReducedMotion,
    toggleMode,
    toggleWithLiquidTransition,
  } = useFluidThemeTransition(transitionDuration);

  const isChromatic = variant === "chromatic";
  const accentSpec = ACCENT_TOKEN_MAP[accent];

  const uid = React.useId().replace(/:/g, "");
  const f = (id: string) => `url(#${uid}-${id})`;

  const els = React.useRef<Record<Kind, LayerEls>>({
    ink: newLayer(),
    pearl: newLayer(),
  });
  const slots = React.useRef<{
    bottom: SVGUseElement | null;
    top: SVGUseElement | null;
  }>({ bottom: null, top: null });
  const st = React.useRef<{
    p: Record<Kind, number>;
    top: Kind;
    busy: boolean;
    target: boolean;
  }>({
    p: { ink: isDark ? 1 : 0, pearl: isDark ? 0 : 1 },
    top: isDark ? "ink" : "pearl",
    busy: false,
    target: isDark,
  });
  const raf = React.useRef(0);
  const btn = React.useRef<HTMLButtonElement | null>(null);
  const readyRef = React.useRef(false);
  const [resolvedColors, setResolvedColors] =
    React.useState<ResolvedLiquidPalette>(INITIAL_LIQUID_PALETTE);

  const setRefs = React.useCallback(
    (node: HTMLButtonElement | null) => {
      btn.current = node;
      if (typeof ref === "function") ref(node);
      else if (ref && typeof ref === "object") {
        ref.current = node;
      }
    },
    [ref],
  );

  // Resolve computed CSS custom properties for SVG filter lighting primitives
  React.useEffect(() => {
    const node = btn.current;
    if (!node) return;

    const refreshColors = () => {
      const bgRgb = resolveTokenRgb(node, "--background", [0.95, 0.95, 0.96]);
      const fgRgb = resolveTokenRgb(node, "--foreground", [0.06, 0.06, 0.08]);
      const bgIsLight = lum(bgRgb) >= lum(fgRgb);
      const darkToken = bgIsLight ? "--foreground" : "--background";
      const lightToken = bgIsLight ? "--background" : "--foreground";
      const darkHex = resolveTokenHex(node, darkToken, "currentColor");
      const lightHex = resolveTokenHex(node, lightToken, "currentColor");
      const accentHex = resolveTokenHex(node, accentSpec.token, lightHex);
      const secondaryHex = resolveTokenHex(
        node,
        accentSpec.secondaryToken,
        lightHex,
      );

      const accentRgb = resolveTokenRgb(
        node,
        accentSpec.token,
        [0.34, 0.34, 0.48],
      );
      const shadeR = (accentRgb[0] * 0.62 + 0.08).toFixed(3);
      const shadeG = (accentRgb[1] * 0.62 + 0.08).toFixed(3);
      const shadeB = (accentRgb[2] * 0.62 + 0.08).toFixed(3);
      const pearlShadeMatrix = isChromatic
        ? `0 0 0 0 ${shadeR}  0 0 0 0 ${shadeG}  0 0 0 0 ${shadeB}  -1.5 0 0 0 1.5`
        : DEFAULT_PEARL_SHADE_MATRIX;

      setResolvedColors({
        inkSolid: `var(${darkToken})`,
        inkMid: isChromatic ? `var(--card)` : `var(${darkToken})`,
        inkTop: isChromatic ? accentSpec.cssVar : "var(--foreground-muted)",
        pearlTop: isChromatic
          ? `color-mix(in oklab, var(${lightToken}) 88%, ${accentSpec.cssVar} 12%)`
          : `var(${lightToken})`,
        pearlMid: isChromatic
          ? `color-mix(in oklab, var(--inset) 76%, ${accentSpec.cssVar} 24%)`
          : "var(--inset)",
        pearlBottom: isChromatic
          ? `color-mix(in oklab, var(--inset) 68%, ${accentSpec.secondaryVar} 26%)`
          : "var(--inset)",
        pearlEdge: isChromatic
          ? `color-mix(in oklab, ${accentSpec.cssVar} 58%, var(--line))`
          : "var(--line)",
        pearlClaw: isChromatic
          ? `color-mix(in oklab, ${accentSpec.cssVar} 34%, var(--inset))`
          : "var(--inset)",
        pearlShadeMatrix,
        specular: isChromatic ? accentHex : lightHex,
        secondarySpecular: isChromatic ? secondaryHex : lightHex,
        diffuse: lightHex,
        veinStroke: isChromatic ? accentHex : darkHex,
        shadowFill: `var(${darkToken})`,
      });
    };

    refreshColors();

    if (typeof MutationObserver === "undefined") return;
    const observer = new MutationObserver(refreshColors);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class", `${"data"}-theme`, "style"],
    });
    return () => observer.disconnect();
  }, [
    accentSpec.cssVar,
    accentSpec.secondaryToken,
    accentSpec.secondaryVar,
    accentSpec.token,
    isChromatic,
    isDark,
    themeKey,
  ]);

  const stack = React.useCallback(
    (top: Kind) => {
      const bottom: Kind = top === "ink" ? "pearl" : "ink";
      slots.current.bottom?.setAttribute("href", `#${uid}-layer-${bottom}`);
      slots.current.top?.setAttribute("href", `#${uid}-layer-${top}`);
      st.current.top = top;
    },
    [uid],
  );

  const sheenPeak = isChromatic ? 0.22 : 0.1;

  const draw = React.useCallback(
    (t = performance.now() / 1000) => {
      const top = st.current.top;
      paintLayer(
        els.current.ink,
        st.current.p.ink,
        t,
        top === "ink" ? 0 : 4,
        sheenPeak,
      );
      paintLayer(
        els.current.pearl,
        st.current.p.pearl,
        t,
        top === "pearl" ? 0 : 4,
        sheenPeak,
      );
    },
    [sheenPeak],
  );

  const run = React.useCallback(
    (toDark: boolean) => {
      const s = st.current;
      cancelAnimationFrame(raf.current);
      const top: Kind = toDark ? "ink" : "pearl";
      const under: Kind = toDark ? "pearl" : "ink";
      s.target = toDark;
      stack(top);

      if (prefersReducedMotion) {
        s.p[top] = 1;
        s.p[under] = 0;
        s.busy = false;
        draw();
        return;
      }

      s.busy = true;
      s.p[under] = 1;
      s.p[top] = 0;
      const t0 = performance.now();
      const tick = (now: number) => {
        const u = clamp((now - t0) / 640);
        s.p[top] = floodEase(u);
        if (u >= 1) {
          s.p[top] = 1;
          s.p[under] = 0;
          s.busy = false;
        }
        draw(now / 1000);
        if (u < 1) raf.current = requestAnimationFrame(tick);
      };
      raf.current = requestAnimationFrame(tick);
    },
    [draw, prefersReducedMotion, stack],
  );

  React.useEffect(() => {
    const s = st.current;
    if (!readyRef.current) {
      readyRef.current = true;
      s.p = { ink: isDark ? 1 : 0, pearl: isDark ? 0 : 1 };
      s.target = isDark;
      stack(isDark ? "ink" : "pearl");
      draw();
      return;
    }
    if (s.target !== isDark) run(isDark);
  }, [isDark, run, draw, stack]);

  React.useEffect(() => {
    if (readyRef.current) {
      draw();
    }
  }, [draw]);

  React.useEffect(() => () => cancelAnimationFrame(raf.current), []);

  // Idle motion when visible and reduced motion is off (also pauses SMIL animations offscreen/hidden).
  React.useEffect(() => {
    if (typeof window === "undefined" || prefersReducedMotion) return;

    let visible = true;
    let last = 0;
    let id = 0;
    let io: IntersectionObserver | null = null;
    const svgEl = btn.current?.querySelector("svg");

    const syncRunning = () => {
      const active = visible && !document.hidden;
      if (active) {
        svgEl?.unpauseAnimations?.();
        if (!id) {
          id = requestAnimationFrame(loop);
        }
      } else {
        svgEl?.pauseAnimations?.();
        if (id) {
          cancelAnimationFrame(id);
          id = 0;
        }
      }
    };

    const loop = (now: number) => {
      id = 0;
      if (!visible || document.hidden) return;
      id = requestAnimationFrame(loop);
      if (st.current.busy || now - last < 33) {
        return;
      }
      last = now;
      draw(now / 1000);
    };

    if (typeof IntersectionObserver !== "undefined" && btn.current) {
      io = new IntersectionObserver(([entry]) => {
        visible = Boolean(entry?.isIntersecting);
        syncRunning();
      });
      io.observe(btn.current);
    }

    document.addEventListener("visibilitychange", syncRunning);
    syncRunning();
    return () => {
      if (id) cancelAnimationFrame(id);
      io?.disconnect();
      document.removeEventListener("visibilitychange", syncRunning);
    };
  }, [draw, prefersReducedMotion]);

  const palette = {
    ink: {
      fill: `url(#${uid}-inkGrad)`,
      claw: resolvedColors.inkSolid,
      mirror: undefined as string | undefined,
    },
    pearl: {
      fill: `url(#${uid}-pearlGrad)`,
      claw: resolvedColors.pearlClaw,
      mirror: "translate(360 0) scale(-1 1)",
    },
  } as const;

  const shapes = (kind: Kind) => {
    const layerEls = els.current[kind];
    const { fill, claw } = palette[kind];
    return (
      <g id={`${uid}-shapes-${kind}`}>
        {CX.map((x, i) => (
          <circle
            key={i}
            ref={(el) => {
              layerEls.c[i] = el;
            }}
            cx={x}
            cy={CY}
            r={0}
            fill={fill}
          />
        ))}
        <circle
          ref={(el) => {
            layerEls.drips[0] = el;
          }}
          cx={kind === "ink" ? 178 : 182}
          cy={176}
          r={0}
          fill={fill}
        />
        <circle
          ref={(el) => {
            layerEls.drips[1] = el;
          }}
          cx={kind === "ink" ? 178 : 182}
          cy={193}
          r={0}
          fill={fill}
        />
        {CLAWS.map((d, i) => (
          <path
            key={i}
            ref={(el) => {
              layerEls.claws[i] = el;
            }}
            d={d}
            pathLength={1}
            fill="none"
            stroke={claw}
            strokeWidth={9}
            strokeLinecap="round"
            strokeDasharray="0 1"
            strokeOpacity={0}
          />
        ))}
      </g>
    );
  };

  const layer = (kind: Kind) => {
    const layerEls = els.current[kind];
    const m = palette[kind].mirror;
    return (
      <g id={`${uid}-layer-${kind}`}>
        <g filter={f("goo")}>
          <g transform={m}>
            <use href={`#${uid}-shapes-${kind}`} />
          </g>
        </g>

        <g transform={m}>
          <g
            ref={(el) => {
              layerEls.knob = el;
            }}
            opacity={0}
          >
            {kind === "pearl" && (
              <ellipse
                cx={275}
                cy={99}
                rx={55}
                ry={52}
                fill={resolvedColors.shadowFill}
                opacity={isChromatic ? 0.24 : 0.28}
                filter={f("blur7")}
              />
            )}
            <circle cx={275} cy={CY} r={BALL} fill={f(`${kind}Knob`)} />
            <circle
              cx={275}
              cy={CY}
              r={BALL - 0.8}
              fill="none"
              stroke={f(`${kind}Rim`)}
              strokeWidth={1.6}
            />
            <ellipse
              cx={254}
              cy={61}
              rx={16}
              ry={8}
              transform="rotate(-32 254 61)"
              fill={isChromatic ? accentSpec.cssVar : resolvedColors.pearlTop}
              opacity={
                kind === "ink"
                  ? isChromatic
                    ? 0.36
                    : 0.3
                  : isChromatic
                    ? 0.34
                    : 0.9
              }
              filter={f("blur3")}
            />
          </g>
        </g>

        <g filter={f(kind === "ink" ? "lightInk" : "shadePearl")}>
          <g opacity={0.6}>
            <g filter={f("goo")}>
              <g transform={m}>
                <use href={`#${uid}-shapes-${kind}`} />
              </g>
            </g>
          </g>
          <g transform={m}>
            {STRANDS.map((strand, i) => (
              <path
                key={i}
                ref={(el) => {
                  layerEls.veins[i] = el;
                }}
                d="M0 0"
                pathLength={1}
                fill="none"
                stroke={resolvedColors.veinStroke}
                strokeWidth={strand.w}
                strokeLinecap="round"
                strokeDasharray="0 1"
                strokeOpacity={0}
              />
            ))}
          </g>
        </g>

        {(kind === "ink" || isChromatic) && (
          <ellipse
            ref={(el) => {
              layerEls.sheen = el;
            }}
            cx={180}
            cy={9}
            rx={130}
            ry={12}
            fill={isChromatic ? accentSpec.cssVar : resolvedColors.pearlTop}
            opacity={0}
            filter={f("blur9")}
          />
        )}
      </g>
    );
  };

  const region = {
    filterUnits: "userSpaceOnUse",
    x: -60,
    y: -50,
    width: 520,
    height: 320,
    colorInterpolationFilters: "sRGB",
  } as const;

  const sizePx = FLUID_LIQUID_TOGGLE_SIZE_PX[size ?? "md"];

  return (
    <Button
      ref={setRefs}
      variant="unstyled"
      size="unstyled"
      type="button"
      role="switch"
      aria-checked={isDark}
      aria-label={props["aria-label"] ?? "Toggle theme"}
      data-slot="fluid-liquid-toggle"
      data-variant={variant}
      data-accent={accent}
      data-state={isDark ? "dark" : "light"}
      className={cn(fluidLiquidToggleVariants({ variant, size }), className)}
      style={{
        fontSize: `${sizePx}px`,
        width: "12em",
        height: "5.667em",
        ...style,
      }}
      onClick={(e) => {
        onClick?.(e);
        if (e.defaultPrevented || st.current.busy) return;
        const nextDark = !isDark;
        if (viewTransition) {
          toggleWithLiquidTransition(e);
        } else {
          toggleMode();
        }
        onThemeToggle?.(nextDark);
      }}
      {...props}
    >
      <div
        aria-hidden="true"
        className="bg-scrim pointer-events-none absolute rounded-full blur-md transition-opacity duration-300"
        style={{
          left: "8%",
          right: "8%",
          bottom: "-0.5em",
          height: "1.4em",
          opacity: isChromatic ? 0.55 : 0.45,
        }}
      />

      <svg
        aria-hidden="true"
        viewBox="-40 -30 440 250"
        className="pointer-events-none absolute overflow-visible"
        style={{
          top: "-1em",
          left: "-1.333em",
          height: "8.333em",
          width: "14.667em",
        }}
      >
        <defs>
          <filter id={`${uid}-goo`} {...region}>
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.011 0.017"
              numOctaves="2"
              seed="4"
              result="n"
            >
              {!prefersReducedMotion && (
                <animate
                  attributeName="baseFrequency"
                  dur="9s"
                  repeatCount="indefinite"
                  values="0.011 0.017;0.015 0.022;0.011 0.017"
                />
              )}
            </feTurbulence>
            <feDisplacementMap
              in="SourceGraphic"
              in2="n"
              scale="4"
              xChannelSelector="R"
              yChannelSelector="G"
              result="d"
            />
            <feGaussianBlur in="d" stdDeviation="5" result="b" />
            <feColorMatrix
              in="b"
              values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 22 -9"
            />
          </filter>

          <filter id={`${uid}-lightInk`} {...region}>
            <feGaussianBlur in="SourceAlpha" stdDeviation="2" result="h" />
            <feSpecularLighting
              in="h"
              surfaceScale="10"
              specularConstant={isChromatic ? "0.95" : "0.85"}
              specularExponent="36"
              lightingColor={resolvedColors.specular}
              result="s1"
            >
              <feDistantLight azimuth="268" elevation="30">
                {!prefersReducedMotion && (
                  <animate
                    attributeName="azimuth"
                    dur="8s"
                    repeatCount="indefinite"
                    values="252;288;252"
                  />
                )}
              </feDistantLight>
            </feSpecularLighting>
            <feSpecularLighting
              in="h"
              surfaceScale="10"
              specularConstant={isChromatic ? "0.42" : "0.35"}
              specularExponent="30"
              lightingColor={resolvedColors.secondarySpecular}
              result="s2"
            >
              <feDistantLight azimuth="90" elevation="26" />
            </feSpecularLighting>
            <feComposite
              in="s1"
              in2="s2"
              operator="arithmetic"
              k2="1"
              k3="1"
              result="s"
            />
            <feComposite in="s" in2="SourceAlpha" operator="in" />
          </filter>

          <filter id={`${uid}-shadePearl`} {...region}>
            <feGaussianBlur in="SourceAlpha" stdDeviation="2" result="h" />
            <feDiffuseLighting
              in="h"
              surfaceScale="9"
              diffuseConstant="1.12"
              lightingColor={resolvedColors.diffuse}
              result="d"
            >
              <feDistantLight azimuth="250" elevation="62" />
            </feDiffuseLighting>
            <feColorMatrix
              in="d"
              values={resolvedColors.pearlShadeMatrix}
              result="sh"
            />
            <feComposite in="sh" in2="SourceAlpha" operator="in" />
          </filter>

          <filter
            id={`${uid}-blur3`}
            x="-50%"
            y="-100%"
            width="200%"
            height="300%"
          >
            <feGaussianBlur stdDeviation="3" />
          </filter>
          <filter
            id={`${uid}-blur7`}
            x="-30%"
            y="-30%"
            width="160%"
            height="160%"
          >
            <feGaussianBlur stdDeviation="7" />
          </filter>
          <filter
            id={`${uid}-blur9`}
            x="-20%"
            y="-200%"
            width="140%"
            height="500%"
          >
            <feGaussianBlur stdDeviation="9" />
          </filter>

          <linearGradient
            id={`${uid}-inkGrad`}
            gradientUnits="userSpaceOnUse"
            x1="0"
            y1="-5"
            x2="360"
            y2="175"
          >
            <stop offset="0" stopColor={resolvedColors.inkMid} />
            <stop offset="1" stopColor={resolvedColors.inkSolid} />
          </linearGradient>

          <linearGradient
            id={`${uid}-pearlGrad`}
            gradientUnits="userSpaceOnUse"
            x1="0"
            y1="-5"
            x2="0"
            y2="175"
          >
            <stop offset="0" stopColor={resolvedColors.pearlTop} />
            <stop offset="0.55" stopColor={resolvedColors.pearlMid} />
            <stop offset="1" stopColor={resolvedColors.pearlBottom} />
          </linearGradient>

          <radialGradient id={`${uid}-inkKnob`} cx="36%" cy="30%" r="78%">
            <stop offset="0" stopColor={resolvedColors.inkTop} />
            <stop offset="0.55" stopColor={resolvedColors.inkMid} />
            <stop offset="1" stopColor={resolvedColors.inkSolid} />
          </radialGradient>

          <radialGradient id={`${uid}-pearlKnob`} cx="36%" cy="30%" r="78%">
            <stop offset="0" stopColor={resolvedColors.pearlTop} />
            <stop offset="0.55" stopColor={resolvedColors.pearlMid} />
            <stop offset="1" stopColor={resolvedColors.pearlEdge} />
          </radialGradient>

          <linearGradient id={`${uid}-inkRim`} x1="0" y1="0" x2="1" y2="1">
            <stop
              offset="0"
              stopColor={
                isChromatic ? accentSpec.cssVar : resolvedColors.pearlTop
              }
              stopOpacity={isChromatic ? 0.72 : 0.4}
            />
            <stop
              offset="0.5"
              stopColor={
                isChromatic ? accentSpec.cssVar : resolvedColors.pearlTop
              }
              stopOpacity={isChromatic ? 0.14 : 0.06}
            />
            <stop
              offset="1"
              stopColor={
                isChromatic ? accentSpec.secondaryVar : resolvedColors.pearlTop
              }
              stopOpacity={isChromatic ? 0.52 : 0.22}
            />
          </linearGradient>

          <linearGradient id={`${uid}-pearlRim`} x1="0" y1="0" x2="1" y2="1">
            <stop
              offset="0"
              stopColor={
                isChromatic ? accentSpec.cssVar : resolvedColors.pearlTop
              }
              stopOpacity={isChromatic ? 0.72 : 1}
            />
            <stop
              offset="0.5"
              stopColor={
                isChromatic ? accentSpec.secondaryVar : resolvedColors.pearlTop
              }
              stopOpacity={isChromatic ? 0.24 : 0.4}
            />
            <stop
              offset="1"
              stopColor={
                isChromatic ? accentSpec.cssVar : resolvedColors.pearlEdge
              }
              stopOpacity={isChromatic ? 0.68 : 0.75}
            />
          </linearGradient>

          {shapes("ink")}
          {shapes("pearl")}
          {layer("ink")}
          {layer("pearl")}
        </defs>

        <use
          ref={(el) => {
            slots.current.bottom = el;
          }}
          href={`#${uid}-layer-pearl`}
        />
        <use
          ref={(el) => {
            slots.current.top = el;
          }}
          href={`#${uid}-layer-ink`}
        />
      </svg>
    </Button>
  );
}

export { fluidLiquidToggleVariants };

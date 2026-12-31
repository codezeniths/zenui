"use client";

import type * as React from "react";
import { useCallback, useEffect, useRef, useSyncExternalStore } from "react";

import { Button } from "#components/primitives/button";
import { cn } from "#lib/cn";

import {
  createFluidPipeline,
  type FluidPipeline,
  MDROP,
  MSPK,
  NP,
  resolveFluidShaderPalette,
} from "./_fluid-shader";
import {
  DaySky,
  MoonFace,
  NightSky,
  SunFace,
} from "./_fluid-theme-toggle-scene";
import {
  FLUID_LIQUID_TOGGLE_SIZE_PX,
  type FluidLiquidToggleAccent,
  type FluidLiquidToggleSize,
  type FluidLiquidToggleVariant,
  type FluidLiquidToggleVariantProps,
} from "./_fluid-liquid-toggle-variants";
import {
  FLUID_THEME_TOGGLE_SIZE_PX,
  type FluidThemeToggleSize,
  type FluidThemeToggleVariantProps,
  fluidThemeToggleVariants,
} from "./_fluid-theme-toggle-variants";
import {
  FluidLiquidToggle,
  type FluidLiquidToggleProps,
  fluidLiquidToggleVariants,
} from "./_fluid-liquid-toggle";
import {
  getLiquidWavefrontKeyframes,
  useFluidThemeTransition,
} from "./_use-fluid-theme-transition";
import { FluidSimulation } from "./_fluid-physics";

export interface FluidThemeToggleProps
  extends
    Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "children" | "size">,
    FluidThemeToggleVariantProps {
  /**
   * Optional callback invoked with the next dark-mode boolean on toggle.
   */
  onThemeToggle?: (isDark: boolean) => void;
  ref?: React.Ref<HTMLButtonElement>;
}

const TRAVEL_EM = 5.8;
const serverFalse = () => false;
const browserTrue = () => true;
const noSubscription = () => () => {};

/**
 * Interactive WebGL SDF fluid theme switch with Verlet proximity tendrils,
 * celestial day/night SVG scenes, View Transition liquid wavefront support,
 * and automatic reduced-motion / absent-WebGL static fallbacks.
 */
export function FluidThemeToggle({
  className,
  size = "md",
  style,
  onClick,
  onThemeToggle,
  ref,
  ...props
}: FluidThemeToggleProps) {
  const { isDark, prefersReducedMotion, themeKey, toggleWithLiquidTransition } =
    useFluidThemeTransition(950);

  const ready = useSyncExternalStore(noSubscription, browserTrue, serverFalse);

  const btnRef = useRef<HTMLButtonElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const simRef = useRef<FluidSimulation | null>(null);
  const pipelineRef = useRef<FluidPipeline | null>(null);
  const wakeRef = useRef<(() => void) | null>(null);
  const targetProgressRef = useRef(isDark ? 1 : 0);
  const snapActiveUntilRef = useRef(0);

  const setRefs = useCallback(
    (node: HTMLButtonElement | null) => {
      btnRef.current = node;
      if (typeof ref === "function") ref(node);
      else if (ref && typeof ref === "object") {
        ref.current = node;
      }
    },
    [ref],
  );

  // Sync shader target and computed palette with resolved theme state
  useEffect(() => {
    targetProgressRef.current = isDark ? 1 : 0;
    const btn = btnRef.current;
    const pipeline = pipelineRef.current;
    if (btn && pipeline) {
      pipeline.setPalette(resolveFluidShaderPalette(btn));
    }
  }, [isDark, themeKey]);

  // WebGL Fluid Simulation Lifecycle
  useEffect(() => {
    if (prefersReducedMotion) return;

    const canvas = canvasRef.current;
    const btn = btnRef.current;
    if (!canvas || !btn) return;

    const pipeline = createFluidPipeline(canvas);
    if (!pipeline) return;
    pipelineRef.current = pipeline;

    const sim = new FluidSimulation();
    simRef.current = sim;

    const syncPalette = () => {
      pipeline.setPalette(resolveFluidShaderPalette(btn));
    };
    syncPalette();

    const themeObserver =
      typeof MutationObserver !== "undefined"
        ? new MutationObserver(syncPalette)
        : null;
    themeObserver?.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class", `${"data"}-theme`, "style"],
    });

    // Cache layout geometry outside the animation frame loop
    let pillX = 0;
    let pillY = 0;
    let pillW = 0;
    let pillH = 0;
    let pillR = 0;
    let pillLs = 0;
    let pillP = 1;
    let sensePx = 100;
    let reachPx = 50;

    const updateGeometry = () => {
      const fontSize = parseFloat(getComputedStyle(btn).fontSize) || 12;
      const bRect = btn.getBoundingClientRect();
      const cRect = canvas.getBoundingClientRect();
      pillX = bRect.left - cRect.left;
      pillY = bRect.top - cRect.top;
      pillW = bRect.width;
      pillH = bRect.height;
      pillR = pillH / 2;
      pillLs = Math.max(0, pillW - pillH);
      pillP = 2 * pillLs + 2 * Math.PI * pillR || 1;
      sensePx = 8.5 * fontSize;
      reachPx = 4.2 * fontSize;
    };

    updateGeometry();

    const ro =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(() => updateGeometry())
        : null;
    ro?.observe(btn);

    let rafId = 0;
    let contextLost = false;
    let isVisible = true;
    let prevTime = performance.now();
    let themeProgress = targetProgressRef.current;
    let isHovered = false;
    let fluidAlpha = 0;
    let quadUploaded = false;
    const ptr = { x: -999, y: -999, active: false };

    const scheduleFrame = () => {
      if (contextLost || !isVisible || document.hidden || rafId) return;
      prevTime = performance.now();
      rafId = requestAnimationFrame(loop);
    };
    wakeRef.current = scheduleFrame;

    const onContextLost = (e: Event) => {
      e.preventDefault();
      contextLost = true;
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const onVisibilityChange = () => {
      if (document.hidden) {
        if (rafId) {
          cancelAnimationFrame(rafId);
          rafId = 0;
        }
      } else {
        scheduleFrame();
      }
    };

    const io =
      typeof IntersectionObserver !== "undefined"
        ? new IntersectionObserver(([entry]) => {
            isVisible = Boolean(entry?.isIntersecting);
            if (isVisible) {
              scheduleFrame();
            } else if (rafId) {
              cancelAnimationFrame(rafId);
              rafId = 0;
            }
          })
        : null;
    io?.observe(btn);

    const onWindowPointerMove = (e: PointerEvent) => {
      if (!isVisible || document.hidden) return;
      const cRect = canvas.getBoundingClientRect();
      const px = e.clientX - cRect.left;
      const py = e.clientY - cRect.top;

      const near = sim.nearest(px, py, {
        x: pillX,
        y: pillY,
        w: pillW,
        h: pillH,
        r: pillR,
        ls: pillLs,
        P: pillP,
      });

      if (near.dist <= sensePx) {
        isHovered = true;
        ptr.x = px;
        ptr.y = py;
        ptr.active = true;
        scheduleFrame();
      } else if (isHovered) {
        isHovered = false;
        ptr.active = false;
        sim.snap(false);
        scheduleFrame();
      }
    };

    const onWindowPointerLeave = () => {
      if (isHovered) {
        isHovered = false;
        ptr.active = false;
        sim.snap(false);
        scheduleFrame();
      }
    };

    canvas.addEventListener("webglcontextlost", onContextLost);
    document.addEventListener("visibilitychange", onVisibilityChange);
    window.addEventListener("pointermove", onWindowPointerMove, {
      passive: true,
    });
    window.addEventListener("pointerleave", onWindowPointerLeave);
    window.addEventListener("blur", onWindowPointerLeave);

    const loop = (now: number) => {
      rafId = 0;
      if (contextLost || !isVisible || document.hidden) return;
      const dt = Math.min(0.033, (now - prevTime) / 1000);
      prevTime = now;

      themeProgress +=
        (targetProgressRef.current - themeProgress) * Math.min(1, dt * 5.5);

      const isSnapping =
        now < snapActiveUntilRef.current ||
        sim.mode === "snap" ||
        sim.spikes.length > 0 ||
        sim.drops.length > 0;
      const targetAlpha = isHovered || isSnapping ? 1 : 0;
      fluidAlpha += (targetAlpha - fluidAlpha) * Math.min(1, dt * 14);

      if (fluidAlpha < 0.005) {
        if (canvas.style.opacity !== "0") canvas.style.opacity = "0";
        if (!isHovered && !isSnapping) {
          // Stop scheduling idle frames until pointer proximity, toggle, or theme change restarts us.
          if (Math.abs(targetProgressRef.current - themeProgress) > 0.005) {
            scheduleFrame();
          }
          return;
        }
      } else {
        const nextOp = fluidAlpha.toFixed(3);
        if (canvas.style.opacity !== nextOp) canvas.style.opacity = nextOp;
      }

      const dpr = Math.min(2, window.devicePixelRatio || 1);
      const w = canvas.offsetWidth;
      const h = canvas.offsetHeight;

      if (
        canvas.width !== Math.round(w * dpr) ||
        canvas.height !== Math.round(h * dpr)
      ) {
        canvas.width = Math.round(w * dpr);
        canvas.height = Math.round(h * dpr);
        pipeline.gl.viewport(0, 0, canvas.width, canvas.height);
        updateGeometry();
      }

      sim.update(
        dt,
        ptr,
        {
          x: pillX,
          y: pillY,
          w: pillW,
          h: pillH,
          r: pillR,
          ls: pillLs,
          P: pillP,
        },
        sensePx,
        reachPx,
      );

      const { gl, uniforms, ptsData, spkData, spkRData, dropData, quadData } =
        pipeline;

      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);

      gl.uniform2f(uniforms.uRes, canvas.width, canvas.height);
      gl.uniform1f(uniforms.uDpr, dpr);
      gl.uniform4f(uniforms.uPill, pillX, pillY, pillW, pillH);
      gl.uniform1f(uniforms.uThemeMode, themeProgress);
      gl.uniform1f(uniforms.uCount, sim.strands.length);

      sim.strands.forEach((st, si) => {
        for (let i = 0; i < NP; i++) {
          const o = (si * NP + i) * 4;
          ptsData[o] = st.x[i] ?? 0;
          ptsData[o + 1] = st.y[i] ?? 0;
          ptsData[o + 2] = Math.max(
            0.35,
            st.width * (1.65 - 1.1 * (i / (NP - 1))),
          );
          ptsData[o + 3] = 1;
        }
      });
      gl.uniform4fv(uniforms.uPts, ptsData);

      spkData.fill(0);
      spkRData.fill(0);
      sim.spikes.forEach((sp, k) => {
        if (k >= MSPK) return;
        const b = sim.at(sp.s, {
          x: pillX,
          y: pillY,
          w: pillW,
          h: pillH,
          r: pillR,
          ls: pillLs,
          P: pillP,
        });
        const ang = Math.atan2(b.ny, b.nx) + sp.tilt;
        spkData[k * 4] = b.x;
        spkData[k * 4 + 1] = b.y;
        spkData[k * 4 + 2] = b.x + Math.cos(ang) * sp.len;
        spkData[k * 4 + 3] = b.y + Math.sin(ang) * sp.len;
        spkRData[k * 4] = 1.3;
        spkRData[k * 4 + 1] = 1;
      });
      gl.uniform4fv(uniforms.uSpk, spkData);
      gl.uniform4fv(uniforms.uSpkR, spkRData);

      dropData.fill(0);
      sim.drops.forEach((d, k) => {
        if (k >= MDROP) return;
        dropData[k * 4] = d.x;
        dropData[k * 4 + 1] = d.y;
        dropData[k * 4 + 2] = d.r;
        dropData[k * 4 + 3] = 1;
      });
      gl.uniform4fv(uniforms.uDrop, dropData);

      gl.uniform4f(
        uniforms.uMound,
        pillX + pillW / 2,
        pillY + pillH / 2,
        pillX + pillW / 2,
        pillY + pillH / 2,
      );
      gl.uniform2f(uniforms.uMoundR, 0, 0);
      gl.uniform1f(uniforms.uLean, 0);

      if (!quadUploaded) {
        quadData.set([-1, -1, 1, -1, -1, 1, 1, 1]);
        gl.bufferData(gl.ARRAY_BUFFER, quadData, gl.STATIC_DRAW);
        quadUploaded = true;
      }
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);

      scheduleFrame();
    };

    scheduleFrame();

    return () => {
      wakeRef.current = null;
      if (rafId) cancelAnimationFrame(rafId);
      themeObserver?.disconnect();
      ro?.disconnect();
      io?.disconnect();
      canvas.removeEventListener("webglcontextlost", onContextLost);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      window.removeEventListener("pointermove", onWindowPointerMove);
      window.removeEventListener("pointerleave", onWindowPointerLeave);
      window.removeEventListener("blur", onWindowPointerLeave);
      pipeline.dispose();
      pipelineRef.current = null;
      simRef.current = null;
    };
  }, [prefersReducedMotion]);

  const handleToggle = (e: React.MouseEvent<HTMLButtonElement>) => {
    onClick?.(e);
    if (e.defaultPrevented) return;

    if (!prefersReducedMotion) {
      simRef.current?.snap(true);
      snapActiveUntilRef.current = performance.now() + 1200;
      wakeRef.current?.();
    }

    const nextDark = !isDark;
    targetProgressRef.current = nextDark ? 1 : 0;

    toggleWithLiquidTransition(e);
    onThemeToggle?.(nextDark);
  };

  const progress = isDark ? 1 : 0;
  const knobX = (1 - progress) * TRAVEL_EM;
  const sizePx = FLUID_THEME_TOGGLE_SIZE_PX[size ?? "md"];
  const shouldAnimate = ready && !prefersReducedMotion;

  return (
    <div
      className="relative inline-flex items-center justify-center"
      style={{ fontSize: `${sizePx}px` }}
    >
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        data-slot="fluid-theme-toggle-canvas"
        style={{
          opacity: 0,
          inset: "-7.5em",
          width: "calc(100% + 15em)",
          height: "calc(100% + 15em)",
        }}
        className="z-decor pointer-events-none absolute transition-opacity"
      />

      <Button
        ref={setRefs}
        variant="unstyled"
        size="unstyled"
        type="button"
        role="switch"
        aria-checked={isDark}
        aria-label={props["aria-label"] ?? "Toggle theme"}
        data-slot="fluid-theme-toggle"
        data-state={isDark ? "dark" : "light"}
        data-ready={ready}
        data-reduced-motion={prefersReducedMotion ? "true" : "false"}
        onClick={handleToggle}
        className={cn(fluidThemeToggleVariants({ size }), className)}
        style={{
          fontSize: `${sizePx}px`,
          width: "12em",
          height: "6.2em",
          ...style,
        }}
        {...props}
      >
        <div className="absolute inset-0 overflow-hidden rounded-full shadow-none">
          <DaySky opacity={1 - progress} reducedMotion={prefersReducedMotion} />
          <NightSky opacity={progress} reducedMotion={prefersReducedMotion} />

          <div
            className="shadow-float absolute overflow-hidden rounded-full will-change-transform"
            style={{
              top: "0.4em",
              left: "0.4em",
              width: "5.4em",
              height: "5.4em",
              transform: `translateX(${knobX}em)`,
              transition: shouldAnimate
                ? "transform 600ms cubic-bezier(0.65, 0, 0.3, 1)"
                : "none",
            }}
          >
            <SunFace
              opacity={1 - progress}
              scale={1 - progress * 0.22}
              rotate={progress * -80}
            />
            <MoonFace
              opacity={progress}
              scale={0.78 + progress * 0.22}
              rotate={(1 - progress) * 80}
            />
          </div>

          <div
            aria-hidden="true"
            className="border-line pointer-events-none absolute inset-0 rounded-full border"
          />
        </div>
      </Button>
    </div>
  );
}

export {
  FLUID_LIQUID_TOGGLE_SIZE_PX,
  FLUID_THEME_TOGGLE_SIZE_PX,
  FluidLiquidToggle,
  fluidLiquidToggleVariants,
  fluidThemeToggleVariants,
  getLiquidWavefrontKeyframes,
  useFluidThemeTransition,
  type FluidLiquidToggleAccent,
  type FluidLiquidToggleProps,
  type FluidLiquidToggleSize,
  type FluidLiquidToggleVariant,
  type FluidLiquidToggleVariantProps,
  type FluidThemeToggleSize,
  type FluidThemeToggleVariantProps,
};

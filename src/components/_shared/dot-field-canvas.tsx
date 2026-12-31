"use client";

import type * as React from "react";
import { useEffect, useRef } from "react";

import { cn } from "#lib/cn";

export interface DotFieldCanvasProps extends React.ComponentProps<"canvas"> {
  /** Distance between dots, in px. @defaultValue 16 */
  spacing?: number | undefined;
  /** Let pointer swipes push dots and clicks send shockwaves. @defaultValue true */
  interactive?: boolean | undefined;
  /** Seed for the deterministic halftone pattern. @defaultValue 7 */
  seed?: number | undefined;
  /**
   * Optional CSS custom property name (e.g. `"--primary"`) used to resolve
   * the dot fill color via `getComputedStyle(canvas)`. Falls back to the
   * computed `color` property when omitted or unset.
   */
  colorVarName?: string | null | undefined;
  /**
   * Element to attach pointer listeners and IntersectionObserver to.
   * Defaults to the canvas's parent element when omitted.
   */
  interactionRef?: React.RefObject<HTMLElement | null> | undefined;
  /**
   * Minimum allowed dot spacing in px.
   * @defaultValue 6
   */
  minSpacing?: number | undefined;
}

// Width of a light or dark patch in the idle halftone, in px.
const NOISE_SCALE = 240;
// How fast the halftone pattern drifts through time.
const NOISE_SPEED = 0.07;
// The noise is sampled on every third dot and blended in between.
const TONE_STEP = 3;
// The idle drift is slow; a frame every 33ms is plenty for it.
const IDLE_FRAME_MS = 33;
// Spring membrane constants (units per second squared).
const ANCHOR = 26;
const COUPLING = 340;
const DAMPING = 2.4;
// Fixed physics timestep so springs behave identically across refresh rates.
const STEP = 1 / 120;
// Pointer wake parameters.
const POINTER_RADIUS = 72;
const POINTER_GAIN = 14;
const POINTER_MAX_SPEED = 2600;
const POINTER_PART = 0.45;
// Click shockwave parameters.
const SHOCK_SPEED = 620;
const SHOCK_WIDTH = 34;
const SHOCK_FORCE = 5200;
const SHOCK_LIFE = 1.3;
// Compression scales dot radius to create light/dark wake bands.
const COMPRESSION_GAIN = 3;
// Dot radii are quantized into buckets for batched Path2D fills.
const BUCKETS = 10;
// Settling thresholds for sleeping the physics loop.
const REST_SPEED = 2;
const REST_OFFSET = 0.15;

interface Shock {
  x: number;
  y: number;
  age: number;
}

interface PointerState {
  x: number;
  y: number;
  lastX: number;
  lastY: number;
  inside: boolean;
}

interface Field {
  cols: number;
  rows: number;
  spacing: number;
  originX: number;
  originY: number;
  tone: Float32Array;
  coarse: Float32Array;
  ox: Float32Array;
  oy: Float32Array;
  vx: Float32Array;
  vy: Float32Array;
  ax: Float32Array;
  ay: Float32Array;
}

/** Seeded 3D gradient noise (Ken Perlin's improved noise), roughly -1 to 1. */
function createNoise(seed: number) {
  const p = Array.from({ length: 256 }, (_, i) => i);
  let state = seed >>> 0 || 1;
  const random = () => {
    state = (state * 1_664_525 + 1_013_904_223) >>> 0;
    return state / 4_294_967_296;
  };
  for (let i = 255; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    const tmp = p[i] ?? 0;
    p[i] = p[j] ?? 0;
    p[j] = tmp;
  }
  const perm = new Uint8Array(512);
  for (let i = 0; i < 512; i++) {
    perm[i] = p[i & 255] ?? 0;
  }
  const fade = (t: number) => t * t * t * (t * (t * 6 - 15) + 10);
  const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
  const grad = (hash: number, x: number, y: number, z: number) => {
    const h = hash & 15;
    const u = h < 8 ? x : y;
    let v = z;
    if (h < 4) {
      v = y;
    } else if (h === 12 || h === 14) {
      v = x;
    }
    return ((h & 1) === 0 ? u : -u) + ((h & 2) === 0 ? v : -v);
  };

  return (x: number, y: number, z: number) => {
    const X = Math.floor(x) & 255;
    const Y = Math.floor(y) & 255;
    const Z = Math.floor(z) & 255;
    const fx = x - Math.floor(x);
    const fy = y - Math.floor(y);
    const fz = z - Math.floor(z);
    const u = fade(fx);
    const v = fade(fy);
    const w = fade(fz);
    const A = (perm[X] ?? 0) + Y;
    const AA = (perm[A] ?? 0) + Z;
    const AB = (perm[A + 1] ?? 0) + Z;
    const B = (perm[X + 1] ?? 0) + Y;
    const BA = (perm[B] ?? 0) + Z;
    const BB = (perm[B + 1] ?? 0) + Z;
    return lerp(
      lerp(
        lerp(
          grad(perm[AA] ?? 0, fx, fy, fz),
          grad(perm[BA] ?? 0, fx - 1, fy, fz),
          u,
        ),
        lerp(
          grad(perm[AB] ?? 0, fx, fy - 1, fz),
          grad(perm[BB] ?? 0, fx - 1, fy - 1, fz),
          u,
        ),
        v,
      ),
      lerp(
        lerp(
          grad(perm[AA + 1] ?? 0, fx, fy, fz - 1),
          grad(perm[BA + 1] ?? 0, fx - 1, fy, fz - 1),
          u,
        ),
        lerp(
          grad(perm[AB + 1] ?? 0, fx, fy - 1, fz - 1),
          grad(perm[BB + 1] ?? 0, fx - 1, fy - 1, fz - 1),
          u,
        ),
        v,
      ),
      w,
    );
  };
}

function createField(width: number, height: number, spacing: number): Field {
  const cols = Math.ceil(width / spacing) + 3;
  const rows = Math.ceil(height / spacing) + 3;
  const size = cols * rows;
  return {
    cols,
    rows,
    spacing,
    originX: (width - (cols - 1) * spacing) / 2,
    originY: (height - (rows - 1) * spacing) / 2,
    tone: new Float32Array(size),
    coarse: new Float32Array(
      (Math.ceil((cols - 1) / TONE_STEP) + 1) *
        (Math.ceil((rows - 1) / TONE_STEP) + 1),
    ),
    ox: new Float32Array(size),
    oy: new Float32Array(size),
    vx: new Float32Array(size),
    vy: new Float32Array(size),
    ax: new Float32Array(size),
    ay: new Float32Array(size),
  };
}

function sampleTone(
  field: Field,
  noise: (x: number, y: number, z: number) => number,
  time: number,
) {
  const { cols, rows, spacing, originX, originY, tone, coarse } = field;
  const z = time * NOISE_SPEED;
  const step = spacing * TONE_STEP;
  const coarseCols = Math.ceil((cols - 1) / TONE_STEP) + 1;
  const coarseRows = Math.ceil((rows - 1) / TONE_STEP) + 1;
  for (let j = 0; j < coarseRows; j++) {
    const ny = (originY + j * step) / NOISE_SCALE;
    for (let i = 0; i < coarseCols; i++) {
      const nx = (originX + i * step) / NOISE_SCALE;
      const n =
        noise(nx, ny, z) * 0.75 +
        noise(nx * 2.1 + 9.3, ny * 2.1 + 3.7, z * 1.3) * 0.25;
      coarse[j * coarseCols + i] = Math.min(1, Math.max(0, 0.5 + n * 1.1));
    }
  }
  for (let j = 0; j < rows; j++) {
    const cj = Math.min(Math.floor(j / TONE_STEP), Math.max(0, coarseRows - 2));
    const fy = j / TONE_STEP - cj;
    for (let i = 0; i < cols; i++) {
      const ci = Math.min(
        Math.floor(i / TONE_STEP),
        Math.max(0, coarseCols - 2),
      );
      const fx = i / TONE_STEP - ci;
      const a = cj * coarseCols + ci;
      const top =
        (coarse[a] ?? 0) + ((coarse[a + 1] ?? 0) - (coarse[a] ?? 0)) * fx;
      const bottom =
        (coarse[a + coarseCols] ?? 0) +
        ((coarse[a + coarseCols + 1] ?? 0) - (coarse[a + coarseCols] ?? 0)) *
          fx;
      tone[j * cols + i] = top + (bottom - top) * fy;
    }
  }
}

function neighbours(
  values: Float32Array,
  field: Field,
  i: number,
  j: number,
): number {
  const { cols, rows } = field;
  const k = j * cols + i;
  let sum = 0;
  if (i > 0) sum += values[k - 1] ?? 0;
  if (i < cols - 1) sum += values[k + 1] ?? 0;
  if (j > 0) sum += values[k - cols] ?? 0;
  if (j < rows - 1) sum += values[k + cols] ?? 0;
  return sum;
}

function accelerate(field: Field) {
  const { cols, rows, ox, oy, vx, vy, ax, ay } = field;
  for (let j = 0; j < rows; j++) {
    for (let i = 0; i < cols; i++) {
      const k = j * cols + i;
      const oxk = ox[k] ?? 0;
      const oyk = oy[k] ?? 0;
      ax[k] =
        (ax[k] ?? 0) -
        ANCHOR * oxk +
        COUPLING * (neighbours(ox, field, i, j) - 4 * oxk) -
        DAMPING * (vx[k] ?? 0);
      ay[k] =
        (ay[k] ?? 0) -
        ANCHOR * oyk +
        COUPLING * (neighbours(oy, field, i, j) - 4 * oyk) -
        DAMPING * (vy[k] ?? 0);
    }
  }
}

function applyShocks(field: Field, shocks: Shock[]) {
  const { cols, rows, spacing, originX, originY, ax, ay } = field;
  for (const shock of shocks) {
    const reach = shock.age * SHOCK_SPEED;
    const fade = 1 - shock.age / SHOCK_LIFE;
    const force = SHOCK_FORCE * fade * fade;
    const outer = reach + SHOCK_WIDTH;
    const inner = Math.max(0, reach - SHOCK_WIDTH);
    const i0 = Math.max(0, Math.floor((shock.x - outer - originX) / spacing));
    const i1 = Math.min(
      cols - 1,
      Math.ceil((shock.x + outer - originX) / spacing),
    );
    const j0 = Math.max(0, Math.floor((shock.y - outer - originY) / spacing));
    const j1 = Math.min(
      rows - 1,
      Math.ceil((shock.y + outer - originY) / spacing),
    );
    for (let j = j0; j <= j1; j++) {
      const dy = originY + j * spacing - shock.y;
      for (let i = i0; i <= i1; i++) {
        const dx = originX + i * spacing - shock.x;
        const dist = Math.hypot(dx, dy);
        if (dist < inner || dist > outer || dist === 0) continue;
        const band = 1 - Math.abs(dist - reach) / SHOCK_WIDTH;
        const k = j * cols + i;
        ax[k] = (ax[k] ?? 0) + (dx / dist) * force * band;
        ay[k] = (ay[k] ?? 0) + (dy / dist) * force * band;
      }
    }
  }
}

function applyPointer(field: Field, pointer: PointerState, dt: number) {
  const segX = pointer.x - pointer.lastX;
  const segY = pointer.y - pointer.lastY;
  pointer.lastX = pointer.x;
  pointer.lastY = pointer.y;
  const length = Math.hypot(segX, segY);
  if (!pointer.inside || length < 0.5 || dt <= 0) return false;

  const speed = Math.min(length / dt, POINTER_MAX_SPEED);
  const pvx = (segX / length) * speed;
  const pvy = (segY / length) * speed;
  const { cols, rows, spacing, originX, originY, vx, vy } = field;
  const startX = pointer.x - segX;
  const startY = pointer.y - segY;
  const minX = Math.min(startX, pointer.x) - POINTER_RADIUS;
  const maxX = Math.max(startX, pointer.x) + POINTER_RADIUS;
  const minY = Math.min(startY, pointer.y) - POINTER_RADIUS;
  const maxY = Math.max(startY, pointer.y) + POINTER_RADIUS;
  const i0 = Math.max(0, Math.floor((minX - originX) / spacing));
  const i1 = Math.min(cols - 1, Math.ceil((maxX - originX) / spacing));
  const j0 = Math.max(0, Math.floor((minY - originY) / spacing));
  const j1 = Math.min(rows - 1, Math.ceil((maxY - originY) / spacing));
  const lengthSq = length * length;
  const gain = Math.min(1, POINTER_GAIN * dt);

  for (let j = j0; j <= j1; j++) {
    const py = originY + j * spacing;
    for (let i = i0; i <= i1; i++) {
      const px = originX + i * spacing;
      const t = Math.min(
        1,
        Math.max(0, ((px - startX) * segX + (py - startY) * segY) / lengthSq),
      );
      const awayX = px - startX - segX * t;
      const awayY = py - startY - segY * t;
      const dist = Math.hypot(awayX, awayY);
      if (dist >= POINTER_RADIUS) continue;
      const falloff = 1 - dist / POINTER_RADIUS;
      const k = j * cols + i;
      const amount = gain * falloff * falloff;
      const side = dist > 0 ? (speed * POINTER_PART) / dist : 0;
      const vxk = vx[k] ?? 0;
      const vyk = vy[k] ?? 0;
      vx[k] = vxk + (pvx + awayX * side - vxk) * amount;
      vy[k] = vyk + (pvy + awayY * side - vyk) * amount;
    }
  }
  return true;
}

function integrate(field: Field, shocks: Shock[], h: number) {
  const { ox, oy, vx, vy, ax, ay } = field;
  ax.fill(0);
  ay.fill(0);
  applyShocks(field, shocks);
  accelerate(field);
  let moving = false;
  for (let k = 0; k < ox.length; k++) {
    const nextVx = (vx[k] ?? 0) + (ax[k] ?? 0) * h;
    const nextVy = (vy[k] ?? 0) + (ay[k] ?? 0) * h;
    const nextOx = (ox[k] ?? 0) + nextVx * h;
    const nextOy = (oy[k] ?? 0) + nextVy * h;
    vx[k] = nextVx;
    vy[k] = nextVy;
    ox[k] = nextOx;
    oy[k] = nextOy;
    if (
      !moving &&
      (Math.abs(nextVx) > REST_SPEED ||
        Math.abs(nextVy) > REST_SPEED ||
        Math.abs(nextOx) > REST_OFFSET ||
        Math.abs(nextOy) > REST_OFFSET)
    ) {
      moving = true;
    }
  }
  return moving;
}

function compression(field: Field, i: number, j: number) {
  const { cols, rows, spacing, ox, oy } = field;
  const k = j * cols + i;
  const left = i > 0 ? (ox[k - 1] ?? 0) : 0;
  const right = i < cols - 1 ? (ox[k + 1] ?? 0) : 0;
  const up = j > 0 ? (oy[k - cols] ?? 0) : 0;
  const down = j < rows - 1 ? (oy[k + cols] ?? 0) : 0;
  return -(right - left + down - up) / (2 * spacing);
}

function drawField(
  ctx: CanvasRenderingContext2D,
  field: Field,
  size: { width: number; height: number; fillColor: string },
  moving: boolean,
) {
  const { cols, rows, spacing, originX, originY, tone, ox, oy } = field;
  const maxRadius = spacing * 0.42;
  const paths = Array.from({ length: BUCKETS }, () => new Path2D());
  const filled = new Uint8Array(BUCKETS);
  for (let j = 0; j < rows; j++) {
    for (let i = 0; i < cols; i++) {
      const k = j * cols + i;
      let amount = 0.12 + 0.6 * (tone[k] ?? 0);
      if (moving) {
        amount *= 1 + COMPRESSION_GAIN * compression(field, i, j);
      }
      const bucket = Math.round(
        Math.min(1, Math.max(0, amount)) * (BUCKETS - 1),
      );
      if (bucket === 0) continue;
      const radius = (maxRadius * bucket) / (BUCKETS - 1);
      const x = originX + i * spacing + (ox[k] ?? 0);
      const y = originY + j * spacing + (oy[k] ?? 0);
      const path = paths[bucket];
      if (!path) continue;
      path.moveTo(x + radius, y);
      path.arc(x, y, radius, 0, Math.PI * 2);
      filled[bucket] = 1;
    }
  }
  ctx.clearRect(0, 0, size.width, size.height);
  ctx.fillStyle = size.fillColor;
  for (let b = 1; b < BUCKETS; b++) {
    const path = paths[b];
    if (filled[b] && path) {
      ctx.globalAlpha = 0.2 + (0.32 * b) / (BUCKETS - 1);
      ctx.fill(path);
    }
  }
  ctx.globalAlpha = 1;
}

/**
 * Shared runtime halftone spring-membrane canvas.
 * Resolves colors exclusively from computed CSS tokens, cleans up all listeners
 * and observers on unmount, and renders a static frame under `prefers-reduced-motion`.
 */
export function DotFieldCanvas({
  spacing = 16,
  interactive = true,
  seed = 7,
  colorVarName,
  interactionRef,
  minSpacing = 6,
  className,
  "aria-hidden": ariaHidden = true,
  ...props
}: DotFieldCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const target = interactionRef?.current ?? canvas.parentElement ?? canvas;
    const hasMatchMedia = typeof window.matchMedia === "function";
    const reduceQuery = hasMatchMedia
      ? window.matchMedia("(prefers-reduced-motion: reduce)")
      : null;
    let reduceMotion = reduceQuery?.matches ?? false;

    const noise = createNoise(seed);
    const gap = Math.max(minSpacing, spacing);
    const canvasSize = { width: 0, height: 0, fillColor: "" };
    let field = createField(0, 0, gap);

    const resolveColor = () => {
      if (colorVarName) {
        const value = getComputedStyle(canvas)
          .getPropertyValue(colorVarName)
          .trim();
        if (value) return value;
      }
      return getComputedStyle(canvas).color;
    };

    const pointer: PointerState = {
      x: 0,
      y: 0,
      lastX: 0,
      lastY: 0,
      inside: false,
    };
    const shocks: Shock[] = [];
    let time = 0;
    let last = 0;
    let lastTone = 0;
    let carry = 0;
    let stirring = false;
    let awake = false;
    let raf = 0;
    let visible = true;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvasSize.width = rect.width;
      canvasSize.height = rect.height;
      canvas.width = Math.max(1, Math.round(canvasSize.width * dpr));
      canvas.height = Math.max(1, Math.round(canvasSize.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      canvasSize.fillColor = resolveColor();
      field = createField(canvasSize.width, canvasSize.height, gap);
      sampleTone(field, noise, time);
      awake = false;
    };

    const physics = (dt: number) => {
      const pushed = applyPointer(field, pointer, dt);
      carry = Math.min(carry + dt, STEP * 6);
      while (carry >= STEP) {
        carry -= STEP;
        for (const shock of shocks) shock.age += STEP;
        while (shocks.length > 0 && (shocks[0]?.age ?? 0) > SHOCK_LIFE) {
          shocks.shift();
        }
        stirring = integrate(field, shocks, STEP);
      }
      if (!(pushed || stirring || shocks.length > 0)) {
        field.ox.fill(0);
        field.oy.fill(0);
        field.vx.fill(0);
        field.vy.fill(0);
        awake = false;
      }
    };

    const frame = (now: number) => {
      raf = 0;
      if (!visible || reduceMotion) return;
      const dt = last ? Math.min((now - last) / 1000, 0.05) : 0;
      last = now;
      time += dt;
      const wasAwake = awake;
      if (awake) physics(dt);
      const toneDue = now - lastTone >= IDLE_FRAME_MS;
      if (toneDue) {
        sampleTone(field, noise, time);
        lastTone = now;
      }
      if (wasAwake || toneDue) {
        drawField(ctx, field, canvasSize, wasAwake);
      }
      raf = requestAnimationFrame(frame);
    };

    const start = () => {
      if (!raf && visible && !reduceMotion) {
        last = 0;
        raf = requestAnimationFrame(frame);
      }
    };

    const wake = () => {
      if (reduceMotion) return;
      if (!awake) {
        awake = true;
        carry = 0;
        stirring = true;
      }
      start();
    };

    resize();
    drawField(ctx, field, canvasSize, false);
    start();

    const redraw = () => {
      resize();
      drawField(ctx, field, canvasSize, false);
    };
    const resizeObserver = new ResizeObserver(redraw);
    resizeObserver.observe(canvas);

    let dprQuery: MediaQueryList | null = null;
    const onDpr = () => {
      redraw();
      watchDpr();
    };
    const watchDpr = () => {
      if (!hasMatchMedia) return;
      dprQuery?.removeEventListener("change", onDpr);
      dprQuery = window.matchMedia(
        `(resolution: ${window.devicePixelRatio || 1}dppx)`,
      );
      dprQuery.addEventListener("change", onDpr);
    };
    watchDpr();

    const local = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      return { x: event.clientX - rect.left, y: event.clientY - rect.top };
    };
    const onMove = (event: PointerEvent) => {
      const point = local(event);
      if (!pointer.inside) {
        pointer.lastX = point.x;
        pointer.lastY = point.y;
        pointer.inside = true;
      }
      pointer.x = point.x;
      pointer.y = point.y;
      if (
        Math.abs(pointer.x - pointer.lastX) > 0.5 ||
        Math.abs(pointer.y - pointer.lastY) > 0.5
      ) {
        wake();
      }
    };
    const onLeave = () => {
      pointer.inside = false;
    };
    const onDown = (event: PointerEvent) => {
      if (
        event.button !== 0 ||
        (event.target as HTMLElement | null)?.closest(
          "a, button, input, textarea, select, label, [role='button']",
        )
      ) {
        return;
      }
      const point = local(event);
      pointer.x = point.x;
      pointer.y = point.y;
      pointer.lastX = point.x;
      pointer.lastY = point.y;
      pointer.inside = true;
      shocks.push({ ...point, age: 0 });
      if (shocks.length > 3) shocks.shift();
      wake();
    };

    const bindPointer = () => {
      target.addEventListener("pointermove", onMove);
      target.addEventListener("pointerleave", onLeave);
      target.addEventListener("pointerdown", onDown);
    };
    const unbindPointer = () => {
      target.removeEventListener("pointermove", onMove);
      target.removeEventListener("pointerleave", onLeave);
      target.removeEventListener("pointerdown", onDown);
    };

    if (interactive && !reduceMotion) {
      bindPointer();
    }

    const onReduceChange = () => {
      reduceMotion = reduceQuery?.matches ?? false;
      if (reduceMotion) {
        cancelAnimationFrame(raf);
        raf = 0;
        unbindPointer();
        field.ox.fill(0);
        field.oy.fill(0);
        field.vx.fill(0);
        field.vy.fill(0);
        awake = false;
        drawField(ctx, field, canvasSize, false);
      } else {
        if (interactive) bindPointer();
        start();
      }
    };
    reduceQuery?.addEventListener("change", onReduceChange);

    let onScreen = true;
    const updateVisible = () => {
      visible = onScreen && document.visibilityState === "visible";
      if (visible) start();
    };
    const intersection =
      typeof IntersectionObserver === "function"
        ? new IntersectionObserver(([entry]) => {
            onScreen = entry?.isIntersecting ?? true;
            updateVisible();
          })
        : null;
    intersection?.observe(target);
    document.addEventListener("visibilitychange", updateVisible);

    const mo =
      typeof MutationObserver !== "undefined"
        ? new MutationObserver(() => {
            const next = resolveColor();
            if (next !== canvasSize.fillColor) {
              canvasSize.fillColor = next;
              if (reduceMotion) drawField(ctx, field, canvasSize, false);
            }
          })
        : null;
    mo?.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class", `${"data"}-theme`],
    });

    return () => {
      cancelAnimationFrame(raf);
      resizeObserver.disconnect();
      dprQuery?.removeEventListener("change", onDpr);
      reduceQuery?.removeEventListener("change", onReduceChange);
      intersection?.disconnect();
      mo?.disconnect();
      document.removeEventListener("visibilitychange", updateVisible);
      unbindPointer();
    };
  }, [colorVarName, interactionRef, interactive, minSpacing, seed, spacing]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden={ariaHidden}
      className={cn("pointer-events-none size-full", className)}
      {...props}
    />
  );
}

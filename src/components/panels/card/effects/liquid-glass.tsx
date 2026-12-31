"use client";

import type { CSSProperties, PointerEvent } from "react";
import { useEffect, useRef, useState } from "react";

import { Card, type CardProps } from "../card";
import { cn } from "#lib/cn";

import {
  type CardEffectTone,
  resolveCardToneColor,
} from "./_shared/tone-utils";
import { useReducedMotion } from "./_shared/use-reduced-motion";

export interface LiquidGlassCardProps extends CardProps {
  /** Semantic color role tinting the glass caustics and Fresnel rim. @defaultValue "primary" */
  tone?: CardEffectTone | undefined;
  /** Index of refraction for Snell's-law bevel bending (1.1–2.0). @defaultValue 1.48 */
  ior?: number | undefined;
  /** Optical bevel rim width in pixels (8–56). @defaultValue 18 */
  bevelWidth?: number | undefined;
  /** Chromatic dispersion spread across R/G/B channels (0–1). @defaultValue 0.35 */
  dispersion?: number | undefined;
  /** Surface frost intensity behind the glass (0–1). @defaultValue 0.18 */
  frost?: number | undefined;
  /** Subtle glass body tint opacity (0–0.45). @defaultValue 0.08 */
  tint?: number | undefined;
  /** Corner radius in pixels for the SDF glass surface. @defaultValue 20 */
  cornerRadius?: number | undefined;
  /** Enable spring-damped 3D tilt following the pointer. @defaultValue true */
  tilt?: boolean | undefined;
  /** Maximum 3D tilt angle in degrees. @defaultValue 6 */
  maxTilt?: number | undefined;
}

const VERTEX_SHADER = `
attribute vec2 a_pos;
varying vec2 v_uv;
void main() {
  v_uv = a_pos * 0.5 + 0.5;
  gl_Position = vec4(a_pos, 0.0, 1.0);
}
`;

const FRAGMENT_SHADER = `
precision highp float;
varying vec2 v_uv;

uniform vec2 u_resolution;
uniform vec2 u_light;
uniform vec2 u_ripple_pos;
uniform float u_ripple_age;
uniform float u_time;
uniform float u_radius;
uniform float u_bevel;
uniform float u_ior;
uniform float u_dispersion;
uniform float u_tint;
uniform vec3 u_accent;
uniform float u_dark;

float sdRoundedBox(vec2 p, vec2 b, float r) {
  vec2 q = abs(p) - b + vec2(r);
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}

vec2 sdNormal(vec2 p, vec2 b, float r) {
  float eps = 1.0;
  float dx = sdRoundedBox(p + vec2(eps, 0.0), b, r) - sdRoundedBox(p - vec2(eps, 0.0), b, r);
  float dy = sdRoundedBox(p + vec2(0.0, eps), b, r) - sdRoundedBox(p - vec2(0.0, eps), b, r);
  vec2 g = vec2(dx, dy);
  float len = length(g);
  return len > 0.0001 ? g / len : vec2(0.0, 1.0);
}

void main() {
  vec2 res = max(u_resolution, vec2(1.0));
  vec2 px = (v_uv - 0.5) * res;
  px.y = -px.y;
  vec2 halfSize = res * 0.5;
  float r = min(u_radius, min(halfSize.x, halfSize.y) - 1.0);
  float d = sdRoundedBox(px, halfSize - 1.0, r);

  if (d > 1.0) {
    discard;
  }

  float edgeMask = 1.0 - smoothstep(-0.6, 0.9, d);
  float bevelDepth = clamp(-d / max(u_bevel, 1.0), 0.0, 1.0);
  float rimFactor = 1.0 - bevelDepth;
  float rimTight = pow(rimFactor, 2.8);
  float prismBand = pow(rimFactor, 5.2);

  // Smooth lens profile giving delicate curved Snell-style edge normals
  float slope = sqrt(max(0.0, 1.0 - bevelDepth * bevelDepth));
  vec2 n2 = sdNormal(px, halfSize - 1.0, r);
  vec3 N = normalize(vec3(n2 * slope * 0.85, max(0.24, bevelDepth)));

  // Click-induced radial liquid ripple perturbing the surface normal
  vec2 toRipple = (v_uv - u_ripple_pos) * res;
  float rDist = length(toRipple);
  float rWave = 0.0;
  float rCrest = 0.0;
  if (u_ripple_age >= 0.0 && u_ripple_age < 2.0) {
    float waveFront = u_ripple_age * 340.0;
    float env = exp(-abs(rDist - waveFront) / 22.0) * (1.0 - u_ripple_age / 2.0);
    rWave = sin((rDist - waveFront) * 0.22) * env;
    rCrest = pow(max(0.0, rWave), 2.0);
    vec2 rDir = rDist > 0.001 ? toRipple / rDist : vec2(0.0, 1.0);
    N = normalize(N + vec3(rDir * rWave * 0.28, 0.0));
  }

  vec3 V = vec3(0.0, 0.0, 1.0);
  vec3 lightVec = normalize(vec3((u_light - v_uv) * vec2(1.3, -1.3), 0.82));
  vec3 H = normalize(lightVec + V);

  // Schlick Fresnel reflection strictly along curved glass edges
  float f0 = pow((u_ior - 1.0) / (u_ior + 1.0), 2.0);
  float ndv = clamp(dot(N, V), 0.0, 1.0);
  float fresnel = (f0 + (1.0 - f0) * pow(1.0 - ndv, 4.4)) * rimTight;

  // Chromatic dispersion refracting the caustic sheen across R/G/B channels
  float dR = 1.0 / max(1.05, u_ior - u_dispersion * 0.18);
  float dG = 1.0 / max(1.05, u_ior);
  float dB = 1.0 / max(1.05, u_ior + u_dispersion * 0.18);
  vec3 refR = refract(-V, N, dR);
  vec3 refG = refract(-V, N, dG);
  vec3 refB = refract(-V, N, dB);

  float t = u_time * 0.28;
  float cR = 0.5 + 0.5 * sin(refR.x * 7.5 + refR.y * 5.2 + t + v_uv.x * 2.8);
  float cG = 0.5 + 0.5 * sin(refG.x * 7.5 + refG.y * 5.2 + t + v_uv.x * 2.8 + 0.3);
  float cB = 0.5 + 0.5 * sin(refB.x * 7.5 + refB.y * 5.2 + t + v_uv.x * 2.8 + 0.6);
  vec3 dispersionColor = vec3(cR, cG, cB) * u_dispersion;

  // Prevent dark neutral ink accents from turning light-mode glass muddy gray
  float accentLum = dot(u_accent, vec3(0.299, 0.587, 0.114));
  float isDarkNeutral = (1.0 - smoothstep(0.14, 0.32, accentLum)) * (1.0 - u_dark);
  vec3 glassAccent = mix(u_accent, vec3(0.86, 0.90, 0.97), isDarkNeutral * 0.92);

  // Subtle dual-lobe specular sheen (never overpowering card text)
  float specTight = pow(max(dot(N, H), 0.0), 64.0) * (0.28 + 0.72 * rimTight);
  float specSoft = pow(max(dot(N, H), 0.0), 14.0) * (0.1 + 0.55 * rimTight);

  // Directional meniscus glint on light-facing bevel + counter-glint opposite
  float lightAlign = clamp(dot(n2, normalize(u_light - vec2(0.5) + vec2(0.0001))), -1.0, 1.0);
  float edgeSheen = pow(max(0.0, lightAlign), 2.2) * prismBand;
  float backSheen = pow(max(0.0, -lightAlign), 2.6) * prismBand;

  // Very gentle translucent pointer wash
  float spot = exp(-dot(u_light - v_uv, u_light - v_uv) * 4.2);

  vec3 crispWhite = vec3(1.0);
  vec3 color = vec3(0.0);

  // Subtle optical tint in body, richer caustic sheen inside the bevel
  color += glassAccent * (u_tint * 0.45 + rimTight * 0.24 + spot * 0.08);
  color += dispersionColor * prismBand * mix(0.28, 0.48, u_dark);
  color += crispWhite * (
    fresnel * mix(0.45, 0.42, u_dark) +
    specTight * mix(0.32, 0.28, u_dark) +
    specSoft * mix(0.12, 0.09, u_dark) +
    edgeSheen * mix(0.52, 0.46, u_dark) +
    backSheen * mix(0.26, 0.22, u_dark)
  );
  // Crisp watery crest on click ripple
  color += mix(glassAccent, crispWhite, 0.7) * rCrest * 0.45;

  // Razor-thin optical hairline right at the glass perimeter
  float innerRim = smoothstep(-1.8, -0.5, d) * (1.0 - smoothstep(-0.5, 0.7, d));
  float rimDir = 0.55 + 0.45 * max(0.0, lightAlign);
  vec3 rimColor = mix(glassAccent, crispWhite, mix(0.7, 0.55, u_dark));
  color += rimColor * innerRim * rimDir * mix(0.55, 0.52, u_dark);

  // Clean subtle light-mode specular lift so clear glass stays luminous
  float lightLift = (1.0 - u_dark) * (0.08 + rimTight * 0.08 + spot * 0.04);
  color += crispWhite * lightLift;

  float alpha = clamp(
    lightLift +
    u_tint * 0.28 +
    rimTight * mix(0.16, 0.14, u_dark) +
    prismBand * mix(0.18, 0.22, u_dark) +
    fresnel * 0.28 +
    specTight * 0.28 +
    specSoft * 0.09 +
    edgeSheen * 0.34 +
    backSheen * 0.18 +
    innerRim * mix(0.48, 0.44, u_dark) +
    rCrest * 0.28,
    0.0,
    0.72
  ) * edgeMask;

  gl_FragColor = vec4(color * alpha, alpha);
}
`;

function compileShader(
  gl: WebGLRenderingContext,
  type: number,
  source: string,
): WebGLShader | null {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

function resolveColorRgb(
  token: string,
  host: HTMLElement,
): [number, number, number] {
  const probe = document.createElement("div");
  probe.style.color = token;
  probe.style.opacity = "0";
  probe.style.position = "absolute";
  probe.style.pointerEvents = "none";
  host.appendChild(probe);
  const computed = getComputedStyle(probe).color;
  probe.remove();

  const canvas = document.createElement("canvas");
  canvas.width = 1;
  canvas.height = 1;
  try {
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) return [0.55, 0.6, 0.72];
    ctx.clearRect(0, 0, 1, 1);
    ctx.fillStyle = computed;
    ctx.fillRect(0, 0, 1, 1);
    const px = ctx.getImageData(0, 0, 1, 1).data;
    return [(px[0] ?? 128) / 255, (px[1] ?? 128) / 255, (px[2] ?? 128) / 255];
  } catch {
    return [0.55, 0.6, 0.72];
  }
}

/**
 * Physical WebGL liquid glass Card effect featuring SDF bevel normals,
 * Snell's-law refraction, RGB chromatic dispersion, Fresnel rims,
 * spring-damped pointer specular & 3D tilt, and click liquid ripples.
 * Falls back gracefully to frosted glass when WebGL is unavailable.
 */
export function LiquidGlassCard({
  tone = "primary",
  ior = 1.48,
  bevelWidth = 18,
  dispersion = 0.35,
  frost = 0.18,
  tint = 0.08,
  cornerRadius = 20,
  tilt = true,
  maxTilt = 6,
  asChild = false,
  className,
  style,
  children,
  onPointerMove,
  onPointerLeave,
  onPointerDown,
  ref,
  ...props
}: LiquidGlassCardProps) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [webglActive, setWebglActive] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const pointerTarget = useRef({ x: 0.32, y: 0.24, inside: false });
  const pointerSpring = useRef({ x: 0.32, y: 0.24, vx: 0, vy: 0 });
  const rippleState = useRef({ x: 0.5, y: 0.5, start: -10 });
  const opticalRef = useRef({
    tone,
    ior,
    bevelWidth,
    dispersion,
    tint,
    cornerRadius,
    tilt,
    maxTilt,
    prefersReducedMotion,
  });
  const syncVisualsRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    opticalRef.current = {
      tone,
      ior,
      bevelWidth,
      dispersion,
      tint,
      cornerRadius,
      tilt,
      maxTilt,
      prefersReducedMotion,
    };
    syncVisualsRef.current?.();
  }, [
    tone,
    ior,
    bevelWidth,
    dispersion,
    tint,
    cornerRadius,
    tilt,
    maxTilt,
    prefersReducedMotion,
  ]);

  const setRef = (node: HTMLDivElement | null) => {
    cardRef.current = node;
    if (typeof ref === "function") {
      ref(node);
    } else if (ref) {
      ref.current = node;
    }
  };

  useEffect(() => {
    if (asChild) return;
    const host = cardRef.current;
    const canvas = canvasRef.current;
    if (!host || !canvas) return;

    let gl: WebGLRenderingContext | null = null;
    try {
      gl = canvas.getContext("webgl", {
        alpha: true,
        antialias: true,
        premultipliedAlpha: true,
      });
    } catch {
      gl = null;
    }
    if (!gl) {
      setWebglActive(false);
      return;
    }

    const vs = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER);
    const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
    const program = gl.createProgram();
    if (!vs || !fs || !program) {
      if (vs) gl.deleteShader(vs);
      if (fs) gl.deleteShader(fs);
      if (program) gl.deleteProgram(program);
      setWebglActive(false);
      return;
    }

    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    gl.deleteShader(vs);
    gl.deleteShader(fs);

    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      gl.deleteProgram(program);
      setWebglActive(false);
      return;
    }

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
      gl.STATIC_DRAW,
    );

    const aPos = gl.getAttribLocation(program, "a_pos");
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

    const uniforms = {
      resolution: gl.getUniformLocation(program, "u_resolution"),
      light: gl.getUniformLocation(program, "u_light"),
      ripplePos: gl.getUniformLocation(program, "u_ripple_pos"),
      rippleAge: gl.getUniformLocation(program, "u_ripple_age"),
      time: gl.getUniformLocation(program, "u_time"),
      radius: gl.getUniformLocation(program, "u_radius"),
      bevel: gl.getUniformLocation(program, "u_bevel"),
      ior: gl.getUniformLocation(program, "u_ior"),
      dispersion: gl.getUniformLocation(program, "u_dispersion"),
      tint: gl.getUniformLocation(program, "u_tint"),
      accent: gl.getUniformLocation(program, "u_accent"),
      dark: gl.getUniformLocation(program, "u_dark"),
    };

    let resolvedTone = opticalRef.current.tone;
    let accentRgb: [number, number, number] = resolveColorRgb(
      resolveCardToneColor(resolvedTone),
      host,
    );
    let isDark = document.documentElement.classList.contains("dark");
    let width = 1;
    let height = 1;
    let raf = 0;
    let contextLost = false;
    let isVisible = true;
    let lastNow = performance.now();
    const startNow = lastNow;

    const shouldRun = () =>
      !contextLost &&
      isVisible &&
      !document.hidden &&
      !opticalRef.current.prefersReducedMotion;

    const resize = () => {
      const rect = host.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      if (!contextLost) {
        gl.viewport(0, 0, canvas.width, canvas.height);
      }
    };

    const draw = (now: number) => {
      raf = 0;
      if (contextLost) return;
      const opt = opticalRef.current;
      const dt = Math.min(0.05, Math.max(0.001, (now - lastNow) / 1000));
      lastNow = now;

      // Damped harmonic spring for silky liquid light tracking
      const target = pointerTarget.current;
      const sp = pointerSpring.current;
      const k = 150;
      const damp = 18;
      const ax = (target.x - sp.x) * k - sp.vx * damp;
      const ay = (target.y - sp.y) * k - sp.vy * damp;
      sp.vx += ax * dt;
      sp.vy += ay * dt;
      sp.x += sp.vx * dt;
      sp.y += sp.vy * dt;

      if (opt.tilt && !opt.prefersReducedMotion) {
        const rx = (0.5 - sp.y) * 2 * opt.maxTilt * (target.inside ? 1 : 0.25);
        const ry = (sp.x - 0.5) * 2 * opt.maxTilt * (target.inside ? 1 : 0.25);
        host.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
      } else {
        host.style.transform = "";
      }

      const elapsed = opt.prefersReducedMotion ? 0 : (now - startNow) / 1000;
      const rippleAge =
        rippleState.current.start < 0
          ? -1
          : (now - rippleState.current.start) / 1000;

      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.useProgram(program);
      gl.uniform2f(uniforms.resolution, width, height);
      gl.uniform2f(uniforms.light, sp.x, sp.y);
      gl.uniform2f(
        uniforms.ripplePos,
        rippleState.current.x,
        rippleState.current.y,
      );
      gl.uniform1f(uniforms.rippleAge, rippleAge);
      gl.uniform1f(uniforms.time, elapsed);
      gl.uniform1f(uniforms.radius, opt.cornerRadius);
      gl.uniform1f(uniforms.bevel, opt.bevelWidth);
      gl.uniform1f(uniforms.ior, opt.ior);
      gl.uniform1f(uniforms.dispersion, opt.dispersion);
      gl.uniform1f(uniforms.tint, opt.tint);
      gl.uniform3f(uniforms.accent, accentRgb[0], accentRgb[1], accentRgb[2]);
      gl.uniform1f(uniforms.dark, isDark ? 1 : 0);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);

      if (shouldRun()) {
        raf = requestAnimationFrame(draw);
      }
    };

    const resumeOrDraw = () => {
      if (contextLost) return;
      if (shouldRun()) {
        if (!raf) {
          lastNow = performance.now();
          raf = requestAnimationFrame(draw);
        }
      } else if (raf) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
    };

    const syncTheme = () => {
      resolvedTone = opticalRef.current.tone;
      accentRgb = resolveColorRgb(resolveCardToneColor(resolvedTone), host);
      isDark = document.documentElement.classList.contains("dark");
      if (opticalRef.current.prefersReducedMotion) {
        if (raf) {
          cancelAnimationFrame(raf);
          raf = 0;
        }
        draw(performance.now());
      } else {
        resumeOrDraw();
      }
    };

    const onContextLost = (e: Event) => {
      e.preventDefault();
      contextLost = true;
      if (raf) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
      setWebglActive(false);
    };

    const onVisibilityChange = () => {
      resumeOrDraw();
    };

    canvas.addEventListener("webglcontextlost", onContextLost);
    document.addEventListener("visibilitychange", onVisibilityChange);

    syncVisualsRef.current = syncTheme;
    resize();
    setWebglActive(true);
    draw(performance.now());

    const ro =
      typeof ResizeObserver !== "undefined" ? new ResizeObserver(resize) : null;
    ro?.observe(host);

    const io =
      typeof IntersectionObserver !== "undefined"
        ? new IntersectionObserver(([entry]) => {
            isVisible = Boolean(entry?.isIntersecting);
            resumeOrDraw();
          })
        : null;
    io?.observe(host);

    const mo =
      typeof MutationObserver !== "undefined"
        ? new MutationObserver(syncTheme)
        : null;
    mo?.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class", `${"data"}-theme`],
    });

    return () => {
      syncVisualsRef.current = null;
      if (raf) cancelAnimationFrame(raf);
      ro?.disconnect();
      io?.disconnect();
      mo?.disconnect();
      canvas.removeEventListener("webglcontextlost", onContextLost);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      host.style.transform = "";
      if (!contextLost && !gl.isContextLost()) {
        gl.disableVertexAttribArray(aPos);
        gl.bindBuffer(gl.ARRAY_BUFFER, null);
        gl.useProgram(null);
        if (buffer) gl.deleteBuffer(buffer);
        gl.deleteProgram(program);
        gl.getExtension("WEBGL_lose_context")?.loseContext();
      }
    };
  }, [asChild]);

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (el) {
      const rect = el.getBoundingClientRect();
      pointerTarget.current = {
        x: (event.clientX - rect.left) / Math.max(1, rect.width),
        y: (event.clientY - rect.top) / Math.max(1, rect.height),
        inside: true,
      };
    }
    onPointerMove?.(event);
  };

  const handlePointerLeave = (event: PointerEvent<HTMLDivElement>) => {
    pointerTarget.current = { x: 0.32, y: 0.24, inside: false };
    onPointerLeave?.(event);
  };

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (el && !prefersReducedMotion) {
      const rect = el.getBoundingClientRect();
      rippleState.current = {
        x: (event.clientX - rect.left) / Math.max(1, rect.width),
        y: (event.clientY - rect.top) / Math.max(1, rect.height),
        start: performance.now(),
      };
    }
    onPointerDown?.(event);
  };

  const blurPx = Math.round(Math.max(0, frost) * 28);
  const surfaceStyle: CSSProperties = {
    borderRadius: cornerRadius,
    backdropFilter: `blur(${blurPx}px) saturate(1.75)`,
    WebkitBackdropFilter: `blur(${blurPx}px) saturate(1.75)`,
    backgroundColor: `color-mix(in oklab, var(--card) ${Math.round(Math.max(0.04, tint) * 100)}%, transparent)`,
    ...style,
  };

  if (asChild) {
    return (
      <Card
        ref={setRef}
        asChild
        data-effect="liquid-glass"
        className={cn("relative overflow-hidden border-transparent", className)}
        style={style}
        {...props}
      >
        {children}
      </Card>
    );
  }

  return (
    <Card
      ref={setRef}
      data-effect="liquid-glass"
      data-webgl={webglActive ? "true" : "false"}
      className={cn(
        "border-line shadow-float relative isolate overflow-hidden bg-transparent transition-transform duration-150 will-change-transform",
        className,
      )}
      style={surfaceStyle}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onPointerDown={handlePointerDown}
      {...props}
    >
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 size-full"
        style={{ borderRadius: cornerRadius }}
      />
      <div className="z-raised relative">{children}</div>
    </Card>
  );
}

export default LiquidGlassCard;

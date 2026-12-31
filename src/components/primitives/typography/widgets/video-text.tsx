"use client";

import type * as React from "react";
import { Children, type ReactNode, useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";

import { Typography, type TypographyOwnProps } from "../typography";
import { cn } from "#lib/cn";

function escapeXml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}

export interface VideoTextProps
  extends
    TypographyOwnProps,
    Omit<React.ComponentProps<"div">, "color" | "className"> {
  /**
   * The video source URL.
   */
  src: string;
  /**
   * Whether to autoplay the video. Disables automatically under reduced motion.
   * @defaultValue true
   */
  autoPlay?: boolean | undefined;
  /**
   * Whether to mute the video.
   * @defaultValue true
   */
  muted?: boolean | undefined;
  /**
   * Whether to loop the video.
   * @defaultValue true
   */
  loop?: boolean | undefined;
  /**
   * Video preload strategy.
   * @defaultValue "auto"
   */
  preload?: "auto" | "metadata" | "none" | undefined;
  /**
   * The text content to display as a video mask.
   */
  children: ReactNode;
  /**
   * Font size for the text mask (numbers treated as vw units).
   * @defaultValue 15
   */
  fontSize?: string | number | undefined;
  /**
   * Font weight for the SVG text mask.
   * @defaultValue "bold"
   */
  fontWeight?: string | number | undefined;
  /**
   * Text anchor for the SVG mask.
   * @defaultValue "middle"
   */
  textAnchor?: string | undefined;
  /**
   * Dominant baseline for the SVG mask.
   * @defaultValue "middle"
   */
  dominantBaseline?: string | undefined;
  /**
   * Font family for the SVG mask.
   */
  fontFamily?: string | undefined;
}

const SVG_VIEWBOX_WIDTH = 800;
const SVG_VIEWBOX_HEIGHT = 300;

function resolveMaskFontFamily(
  fontFamily: string | undefined,
  family: TypographyOwnProps["family"],
): string {
  if (fontFamily) return fontFamily;
  if (family === "serif") return "Georgia, serif";
  if (family === "mono") return "ui-monospace, monospace";
  return "system-ui, -apple-system, sans-serif";
}

function resolveMaskFontSize(fontSize: string | number): string {
  if (typeof fontSize === "number") {
    return `${Math.round(fontSize * 11.5)}px`;
  }
  return fontSize;
}

/**
 * SVG-masked video typography widget rendering media directly through letterforms
 * with an accessible screen-reader copy. Honors `prefers-reduced-motion`.
 */
export function VideoText({
  src,
  children,
  className,
  autoPlay = true,
  muted = true,
  loop = true,
  preload = "auto",
  fontSize = 15,
  fontWeight = "bold",
  textAnchor = "middle",
  dominantBaseline = "central",
  fontFamily,
  as: _unusedAs,
  variant = "display",
  family,
  color,
  ref,
  ...props
}: VideoTextProps) {
  void _unusedAs;
  const prefersReducedMotion = useReducedMotion();
  const resolvedFontFamily = resolveMaskFontFamily(fontFamily, family);
  const videoRef = useRef<HTMLVideoElement>(null);
  const shouldAutoPlay = prefersReducedMotion ? false : autoPlay;

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;
    if (shouldAutoPlay) {
      void el.play()?.catch(() => undefined);
    } else {
      el.pause();
    }
  }, [shouldAutoPlay, src]);

  const [svgMask, setSvgMask] = useState("");
  const content =
    typeof children === "string"
      ? children
      : Children.toArray(children)
          .map((c) =>
            typeof c === "string" || typeof c === "number" ? String(c) : "",
          )
          .join("");

  useEffect(() => {
    if (typeof window === "undefined") return;
    const updateSvgMask = () => {
      const responsiveFontSize = resolveMaskFontSize(fontSize);
      const newSvgMask = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 ${SVG_VIEWBOX_WIDTH} ${SVG_VIEWBOX_HEIGHT}' width='${SVG_VIEWBOX_WIDTH}' height='${SVG_VIEWBOX_HEIGHT}'><text x='${SVG_VIEWBOX_WIDTH / 2}' y='${SVG_VIEWBOX_HEIGHT / 2}' font-size='${escapeXml(responsiveFontSize)}' font-weight='${escapeXml(String(fontWeight))}' text-anchor='${escapeXml(textAnchor)}' dominant-baseline='${escapeXml(dominantBaseline)}' font-family='${escapeXml(resolvedFontFamily)}' fill='black'>${escapeXml(content)}</text></svg>`;
      setSvgMask(newSvgMask);
    };

    updateSvgMask();
    window.addEventListener("resize", updateSvgMask);
    return () => window.removeEventListener("resize", updateSvgMask);
  }, [
    content,
    fontSize,
    fontWeight,
    textAnchor,
    dominantBaseline,
    resolvedFontFamily,
  ]);

  const dataUrlMask = svgMask
    ? `url("data:image/svg+xml,${encodeURIComponent(svgMask)}")`
    : undefined;

  return (
    <Typography
      asChild
      variant={variant}
      family={family}
      color={color}
      data-slot="video-text"
      className={cn("relative size-full overflow-hidden", className)}
    >
      <div ref={ref} {...props}>
        <div
          className="absolute inset-0 flex items-center justify-center"
          style={
            dataUrlMask
              ? {
                  maskImage: dataUrlMask,
                  WebkitMaskImage: dataUrlMask,
                  maskSize: "contain",
                  WebkitMaskSize: "contain",
                  maskRepeat: "no-repeat",
                  WebkitMaskRepeat: "no-repeat",
                  maskPosition: "center",
                  WebkitMaskPosition: "center",
                }
              : undefined
          }
          aria-hidden="true"
        >
          <video
            key={src}
            ref={videoRef}
            className="size-full object-cover"
            autoPlay={shouldAutoPlay}
            muted={muted}
            loop={loop}
            preload={preload}
            playsInline
          >
            <source src={src} />
            <track kind="captions" />
          </video>
        </div>

        <Typography as="span" className="sr-only">
          {content}
        </Typography>
      </div>
    </Typography>
  );
}

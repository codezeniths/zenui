import type { EmblaCarouselType, EmblaPluginType } from "embla-carousel";

import {
  calculateSlideProgresses,
  getSlideTarget,
} from "./utils/slide-progress";

export interface FlipPluginOptions {
  /**
   * Rotation axis for the card flip.
   * @defaultValue "y"
   */
  axis?: "x" | "y";
  /**
   * Whether to render dynamic 3D specular glare reflections during flipping.
   * @defaultValue true
   */
  glare?: boolean;
  /**
   * Maximum opacity of the glare sheen (0 to 1).
   * @defaultValue 0.5
   */
  maxGlare?: number;
  /**
   * Forward 3D lift distance in pixels at the peak of the 90-degree flip.
   * @defaultValue 40
   */
  lift?: number;
  /**
   * Whether to render a dynamic floor shadow beneath flipping cards.
   * @defaultValue true
   */
  shadow?: boolean;
}

export type FlipPluginType = EmblaPluginType;

/**
 * Creates an Embla Carousel plugin that renders a 180-degree card flip transition
 * with GPU backface culling, dynamic 3D arc lift, specular glare sheen,
 * and adaptive floor shadow elevation.
 */
export function flipPlugin(options: FlipPluginOptions = {}): FlipPluginType {
  const {
    axis = "y",
    glare = true,
    maxGlare = 0.5,
    lift = 40,
    shadow = true,
  } = options;

  let emblaApi: EmblaCarouselType | undefined;
  let floorShadowNode: HTMLDivElement | null = null;

  const applyFlip = () => {
    if (!emblaApi) return;
    const slides = emblaApi.slideNodes();
    const progresses = calculateSlideProgresses(emblaApi);

    let activeFacing = 1;

    progresses.forEach(({ slideIndex, slideProgress, pixelDistance }) => {
      const slideNode = slides[slideIndex];
      if (!slideNode) return;

      const target = getSlideTarget(slideNode);
      const absProgress = Math.abs(slideProgress);
      const translateX = -pixelDistance;
      const rotation = -slideProgress * 180;
      const turn = Math.sin(Math.min(1, absProgress) * Math.PI);
      const liftZ = turn * lift;
      const zIndex = Math.round((1 - Math.min(1, absProgress)) * 50) + 1;

      const transformStr =
        axis === "y"
          ? `translate3d(${translateX.toFixed(2)}px, 0, ${liftZ.toFixed(2)}px) rotateY(${rotation.toFixed(2)}deg)`
          : `translate3d(0, ${translateX.toFixed(2)}px, ${liftZ.toFixed(2)}px) rotateX(${rotation.toFixed(2)}deg)`;

      target.style.transform = transformStr;
      target.style.zIndex = zIndex.toString();
      slideNode.style.zIndex = zIndex.toString();
      target.style.pointerEvents = absProgress < 0.25 ? "auto" : "none";
      target.style.visibility = absProgress > 0.5 ? "hidden" : "visible";

      if (glare) {
        const glareEl = target.querySelector<HTMLDivElement>(
          ":scope > [data-flip-glare]",
        );
        if (glareEl) {
          if (absProgress <= 0.5 && absProgress > 0.01) {
            const frontTurn = Math.sin((absProgress / 0.5) * Math.PI);
            const currentGlareOpacity = frontTurn * maxGlare * 0.45;
            const posPercent = Math.min(
              75,
              Math.max(25, 50 - slideProgress * 45),
            ).toFixed(1);
            const angle = axis === "y" ? 115 : 205;
            const scrimStop = Math.round(frontTurn * 30);

            glareEl.style.opacity = currentGlareOpacity.toFixed(3);
            glareEl.style.background = `linear-gradient(${angle}deg, transparent 0%, color-mix(in oklab, var(--card) 35%, transparent) ${posPercent}%, color-mix(in oklab, var(--scrim) ${scrimStop}%, transparent) 100%)`;
          } else {
            glareEl.style.opacity = "0";
          }
        }
      }

      if (shadow) {
        if (turn > 0.02) {
          const shadowY = Math.round(turn * 22);
          const shadowBlur = Math.round(turn * 36);
          const mixPct = Math.round((0.3 + turn * 0.45) * 100);
          target.style.boxShadow = `0 ${shadowY}px ${shadowBlur}px -4px color-mix(in oklab, var(--scrim) ${mixPct}%, transparent)`;
        } else {
          target.style.boxShadow = "";
        }
      }

      if (absProgress < 0.5) {
        const rad = absProgress * Math.PI;
        activeFacing = Math.abs(Math.cos(rad));
      }
    });

    if (floorShadowNode) {
      const narrow = (0.2 + 0.8 * activeFacing).toFixed(3);
      const shadowOpacity = (0.18 + 0.45 * activeFacing).toFixed(3);
      floorShadowNode.style.transform =
        axis === "y" ? `scaleX(${narrow})` : `scaleY(${narrow})`;
      floorShadowNode.style.opacity = shadowOpacity;
    }
  };

  return {
    name: "flip",
    options: { active: true, ...options },
    init: (embla: EmblaCarouselType) => {
      emblaApi = embla;
      const root = emblaApi.rootNode();
      const container = emblaApi.containerNode();

      root.style.perspective = "1200px";
      root.style.setProperty("-webkit-perspective", "1200px");
      root.style.transformStyle = "preserve-3d";
      root.style.overflow = "visible";

      container.style.transformStyle = "preserve-3d";
      container.style.setProperty("-webkit-transform-style", "preserve-3d");

      emblaApi.slideNodes().forEach((slide) => {
        slide.style.transformStyle = "preserve-3d";
        slide.style.setProperty("-webkit-transform-style", "preserve-3d");
        slide.style.transformOrigin = "50% 50%";
        slide.style.backfaceVisibility = "hidden";
        slide.style.setProperty("-webkit-backface-visibility", "hidden");

        const target = getSlideTarget(slide);
        target.style.transformStyle = "preserve-3d";
        target.style.setProperty("-webkit-transform-style", "preserve-3d");
        target.style.transformOrigin = "50% 50%";
        target.style.backfaceVisibility = "hidden";
        target.style.setProperty("-webkit-backface-visibility", "hidden");

        if (
          typeof window !== "undefined" &&
          window.getComputedStyle(target).position === "static"
        ) {
          target.style.position = "relative";
        }

        if (glare) {
          let glareEl = target.querySelector<HTMLDivElement>(
            ":scope > [data-flip-glare]",
          );
          if (!glareEl) {
            glareEl = document.createElement("div");
            glareEl.setAttribute("data-flip-glare", "true");
            glareEl.setAttribute("aria-hidden", "true");
            glareEl.style.position = "absolute";
            glareEl.style.inset = "0";
            glareEl.style.zIndex = "40";
            glareEl.style.borderRadius = "inherit";
            glareEl.style.pointerEvents = "none";
            glareEl.style.overflow = "hidden";
            glareEl.style.opacity = "0";
            glareEl.style.transition = "none";
            glareEl.style.backfaceVisibility = "hidden";
            glareEl.style.setProperty("-webkit-backface-visibility", "hidden");
            target.appendChild(glareEl);
          }
        }
      });

      if (shadow && !floorShadowNode) {
        floorShadowNode = document.createElement("div");
        floorShadowNode.setAttribute("data-flip-floor-shadow", "true");
        floorShadowNode.setAttribute("aria-hidden", "true");
        floorShadowNode.style.position = "absolute";
        floorShadowNode.style.left = "8%";
        floorShadowNode.style.right = "8%";
        floorShadowNode.style.bottom = "-20px";
        floorShadowNode.style.height = "22px";
        floorShadowNode.style.borderRadius = "50%";
        floorShadowNode.style.background = "var(--scrim)";
        floorShadowNode.style.filter = "blur(16px)";
        floorShadowNode.style.pointerEvents = "none";
        floorShadowNode.style.transformOrigin = "50% 50%";
        floorShadowNode.style.zIndex = "0";
        root.appendChild(floorShadowNode);
      }

      applyFlip();
      emblaApi.on("scroll", applyFlip);
      emblaApi.on("reInit", applyFlip);
      emblaApi.on("slideFocus", applyFlip);
    },
    destroy: () => {
      if (floorShadowNode?.parentNode) {
        floorShadowNode.parentNode.removeChild(floorShadowNode);
        floorShadowNode = null;
      }
      if (emblaApi) {
        emblaApi.off("scroll", applyFlip);
        emblaApi.off("reInit", applyFlip);
        emblaApi.off("slideFocus", applyFlip);

        const root = emblaApi.rootNode();
        root.style.perspective = "";
        root.style.removeProperty("-webkit-perspective");
        root.style.transformStyle = "";
        root.style.overflow = "";

        const container = emblaApi.containerNode();
        container.style.transformStyle = "";
        container.style.removeProperty("-webkit-transform-style");

        emblaApi.slideNodes().forEach((slideNode) => {
          slideNode.style.transformStyle = "";
          slideNode.style.removeProperty("-webkit-transform-style");
          slideNode.style.transformOrigin = "";
          slideNode.style.backfaceVisibility = "";
          slideNode.style.removeProperty("-webkit-backface-visibility");
          slideNode.style.zIndex = "";

          const target = getSlideTarget(slideNode);
          target.style.transform = "";
          target.style.transformStyle = "";
          target.style.removeProperty("-webkit-transform-style");
          target.style.transformOrigin = "";
          target.style.backfaceVisibility = "";
          target.style.removeProperty("-webkit-backface-visibility");
          target.style.visibility = "";
          target.style.zIndex = "";
          target.style.pointerEvents = "";
          target.style.boxShadow = "";
          target.style.position = "";

          const glareEl = target.querySelector<HTMLDivElement>(
            ":scope > [data-flip-glare]",
          );
          if (glareEl?.parentNode) {
            glareEl.parentNode.removeChild(glareEl);
          }
        });
      }
    },
  };
}

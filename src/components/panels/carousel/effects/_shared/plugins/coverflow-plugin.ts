import type { EmblaCarouselType, EmblaPluginType } from "embla-carousel";

import {
  calculateSlideProgresses,
  getSlideTarget,
} from "./utils/slide-progress";

export interface CoverflowPluginOptions {
  /**
   * Slide rotation angle in degrees along the Y-axis.
   * @defaultValue 50
   */
  rotate?: number;
  /**
   * Lateral stretch spacing in pixels between consecutive slides.
   * @defaultValue 0
   */
  stretch?: number;
  /**
   * Perspective depth translation along the Z-axis in pixels.
   * @defaultValue 100
   */
  depth?: number;
  /**
   * Effect multiplier for rotation and depth scaling.
   * @defaultValue 1
   */
  modifier?: number;
  /**
   * Minimum scale factor applied to peripheral inactive slides.
   * @defaultValue 0.85
   */
  scale?: number;
  /**
   * Minimum brightness factor applied to peripheral inactive slides (0 to 1).
   * @defaultValue 0.65
   */
  brightness?: number;
}

export type CoverflowPluginType = EmblaPluginType;

/**
 * Creates an Embla Carousel plugin that renders a 3D Coverflow effect.
 */
export function coverflowPlugin(
  options: CoverflowPluginOptions = {},
): CoverflowPluginType {
  const {
    rotate = 50,
    stretch = 0,
    depth = 100,
    modifier = 1,
    scale = 0.85,
    brightness = 0.65,
  } = options;

  let emblaApi: EmblaCarouselType | undefined;

  const applyCoverflow = () => {
    if (!emblaApi) return;
    const slides = emblaApi.slideNodes();
    const progresses = calculateSlideProgresses(emblaApi);

    progresses.forEach(({ slideIndex, slideProgress }) => {
      const slideNode = slides[slideIndex];
      if (!slideNode) return;

      const target = getSlideTarget(slideNode);
      const absProgress = Math.abs(slideProgress);
      const sign = Math.sign(slideProgress);

      const clampedProgress = Math.max(-1, Math.min(1, slideProgress));
      const rotateY = clampedProgress * rotate * modifier;
      const translateZ = -Math.min(absProgress, 3) * depth * modifier;
      const translateX = -sign * Math.min(absProgress, 1) * stretch * modifier;
      const currentScale =
        scale !== 1 ? 1 - Math.min(absProgress, 2) * (1 - scale) : 1;
      const zIndex = Math.max(1, Math.round(100 - absProgress * 10));
      const brightnessVal = 1 - Math.min(absProgress, 2) * (1 - brightness);
      // Strict 3-slide window (-1, 0, +1) so rotate=0 or stretch never reveals extra slides.
      const opacity =
        absProgress <= 1.05
          ? 1
          : absProgress >= 1.45
            ? 0
            : 1 - (absProgress - 1.05) / 0.4;
      const isInactive = absProgress > 0.4;

      const scaleStr = currentScale !== 1 ? ` scale(${currentScale})` : "";
      target.style.transform = `translate3d(${translateX}px, 0, ${translateZ}px) rotateY(${rotateY}deg)${scaleStr}`;
      target.style.zIndex = zIndex.toString();
      target.style.filter = `brightness(${brightnessVal})`;
      target.style.opacity = opacity.toString();
      target.style.visibility = opacity === 0 ? "hidden" : "visible";
      target.style.pointerEvents = isInactive ? "none" : "auto";

      slideNode.style.zIndex = zIndex.toString();
      slideNode.style.pointerEvents = isInactive ? "none" : "auto";
    });
  };

  return {
    name: "coverflow",
    options: { active: true, ...options },
    init: (embla: EmblaCarouselType) => {
      emblaApi = embla;
      const container = emblaApi.containerNode();
      const root = emblaApi.rootNode();
      container.style.transformStyle = "preserve-3d";
      container.style.setProperty("-webkit-transform-style", "preserve-3d");
      root.style.perspective = "1200px";
      root.style.setProperty("-webkit-perspective", "1200px");

      emblaApi.slideNodes().forEach((slide) => {
        slide.style.transformStyle = "preserve-3d";
        slide.style.setProperty("-webkit-transform-style", "preserve-3d");
        slide.style.backfaceVisibility = "hidden";
        slide.style.setProperty("-webkit-backface-visibility", "hidden");

        const target = getSlideTarget(slide);
        target.style.transformStyle = "preserve-3d";
        target.style.setProperty("-webkit-transform-style", "preserve-3d");
        target.style.transformOrigin = "50% 50%";
        target.style.backfaceVisibility = "hidden";
        target.style.setProperty("-webkit-backface-visibility", "hidden");
      });

      applyCoverflow();
      emblaApi.on("scroll", applyCoverflow);
      emblaApi.on("reInit", applyCoverflow);
      emblaApi.on("slideFocus", applyCoverflow);
      emblaApi.on("settle", applyCoverflow);
      emblaApi.on("select", applyCoverflow);
    },
    destroy: () => {
      if (emblaApi) {
        emblaApi.off("scroll", applyCoverflow);
        emblaApi.off("reInit", applyCoverflow);
        emblaApi.off("slideFocus", applyCoverflow);
        emblaApi.off("settle", applyCoverflow);
        emblaApi.off("select", applyCoverflow);

        const container = emblaApi.containerNode();
        const root = emblaApi.rootNode();
        container.style.transformStyle = "";
        container.style.removeProperty("-webkit-transform-style");
        root.style.perspective = "";
        root.style.removeProperty("-webkit-perspective");

        emblaApi.slideNodes().forEach((slideNode) => {
          const target = getSlideTarget(slideNode);
          target.style.transform = "";
          target.style.transformStyle = "";
          target.style.removeProperty("-webkit-transform-style");
          target.style.zIndex = "";
          target.style.filter = "";
          target.style.opacity = "";
          target.style.visibility = "";
          target.style.pointerEvents = "";
          target.style.backfaceVisibility = "";
          target.style.removeProperty("-webkit-backface-visibility");
          target.style.transformOrigin = "";
          slideNode.style.transformStyle = "";
          slideNode.style.removeProperty("-webkit-transform-style");
          slideNode.style.zIndex = "";
          slideNode.style.pointerEvents = "";
          slideNode.style.backfaceVisibility = "";
          slideNode.style.removeProperty("-webkit-backface-visibility");
        });
      }
    },
  };
}

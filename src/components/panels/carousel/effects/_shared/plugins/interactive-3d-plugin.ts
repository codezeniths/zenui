import type { EmblaCarouselType, EmblaPluginType } from "embla-carousel";

import {
  calculateSlideProgresses,
  getSlideTarget,
} from "./utils/slide-progress";

export interface Interactive3DPluginOptions {
  /**
   * Depth translation along the Z-axis in pixels.
   * @defaultValue 250
   */
  depth?: number;
  /**
   * Maximum rotation angle in degrees along the Y-axis.
   * @defaultValue 14
   */
  maxRotation?: number;
  /**
   * Scale multiplier for inactive background slides.
   * @defaultValue 0.86
   */
  scale?: number;
  /**
   * Minimum opacity for inactive slides.
   * @defaultValue 0.5
   */
  opacity?: number;
  /**
   * Edge clearance margin in pixels to keep side slides within the viewport bounds.
   * @defaultValue 16
   */
  edgeClearance?: number;
  /**
   * Nominal peek displacement percentage of slide width for adjacent cards.
   * @defaultValue 55
   */
  peekPercent?: number;
}

export type Interactive3DPluginType = EmblaPluginType;

/**
 * Creates an Embla Carousel plugin that renders an auto-adaptive interactive 3D perspective deck.
 */
export function interactive3dPlugin(
  options: Interactive3DPluginOptions = {},
): Interactive3DPluginType {
  const {
    depth = 250,
    maxRotation = 14,
    scale = 0.86,
    opacity = 0.5,
    edgeClearance = 16,
    peekPercent = 55,
  } = options;

  let emblaApi: EmblaCarouselType | undefined;
  let resizeObserver: ResizeObserver | null = null;

  const applyInteractive3D = () => {
    if (!emblaApi) return;
    const root = emblaApi.rootNode();
    const viewportWidth = root.offsetWidth || 800;
    const slides = emblaApi.slideNodes();
    const progresses = calculateSlideProgresses(emblaApi);

    const adaptiveDepth = Math.min(depth, Math.max(120, viewportWidth * 0.35));

    const entries = progresses.map(({ slideIndex, slideProgress }) => {
      const slideNode = slides[slideIndex];
      if (!slideNode) return null;
      const target = getSlideTarget(slideNode);
      const slideWidth =
        slideNode.offsetWidth ||
        target.offsetWidth ||
        Math.min(viewportWidth * 0.6, 600);
      return { slideNode, target, slideProgress, slideWidth };
    });

    entries.forEach((entry) => {
      if (!entry) return;
      const { slideNode, target, slideProgress, slideWidth } = entry;

      let absProgress = Math.abs(slideProgress);
      let sign = Math.sign(slideProgress);

      if (absProgress < 0.005) {
        absProgress = 0;
        sign = 0;
      }

      const scaleVal =
        absProgress === 0 ? 1 : 1 - Math.min(absProgress, 2) * (1 - scale);
      const scaledWidth = slideWidth * scaleVal;
      const maxSafeOffsetPx = Math.max(
        0,
        (viewportWidth - scaledWidth) / 2 - edgeClearance,
      );
      const nominalOffsetPx = (peekPercent / 100) * slideWidth;
      const step1Px = Math.min(nominalOffsetPx, maxSafeOffsetPx);
      const step1Percent =
        slideWidth > 0 ? (step1Px / slideWidth) * 100 : peekPercent;
      const step2Percent = step1Percent * 0.55;
      const step3Percent = step1Percent * 0.28;

      let desiredPosition = 0;
      if (absProgress <= 1) {
        desiredPosition = absProgress * step1Percent;
      } else if (absProgress <= 2) {
        desiredPosition = step1Percent + (absProgress - 1) * step2Percent;
      } else {
        desiredPosition =
          step1Percent + step2Percent + (absProgress - 2) * step3Percent;
      }

      const nativePosition = absProgress * 100;
      const translateX =
        absProgress === 0 ? 0 : (desiredPosition - nativePosition) * sign;

      const translateZ = absProgress === 0 ? 0 : -absProgress * adaptiveDepth;
      const rotateY =
        absProgress === 0
          ? 0
          : -sign * Math.min(absProgress, 1.5) * maxRotation;
      const opacityVal =
        absProgress === 0
          ? 1
          : absProgress > 2.2
            ? 0
            : Math.max(0, 1 - Math.min(absProgress, 2) * (1 - opacity));
      const isInactive = absProgress > 0.3;
      const shadow = isInactive ? "var(--shadow-dialog)" : "none";
      const zIndex =
        absProgress === 0
          ? 100
          : Math.max(1, Math.round(100 - absProgress * 10));

      slideNode.style.zIndex = zIndex.toString();
      slideNode.style.pointerEvents = isInactive ? "none" : "auto";

      target.style.transform = `translate3d(${translateX}%, 0, ${translateZ}px) rotateY(${rotateY}deg) scale(${scaleVal})`;
      target.style.opacity = opacityVal.toString();
      target.style.visibility = opacityVal === 0 ? "hidden" : "visible";
      target.style.boxShadow = shadow;
      target.style.pointerEvents = isInactive ? "none" : "auto";
    });
  };

  return {
    name: "interactive3d",
    options: { active: true, ...options },
    init: (embla: EmblaCarouselType) => {
      emblaApi = embla;
      const root = emblaApi.rootNode();
      const container = emblaApi.containerNode();
      container.style.transformStyle = "preserve-3d";
      container.style.setProperty("-webkit-transform-style", "preserve-3d");
      root.style.perspective = "1500px";
      root.style.setProperty("-webkit-perspective", "1500px");

      emblaApi.slideNodes().forEach((slide) => {
        slide.style.transformStyle = "preserve-3d";
        slide.style.setProperty("-webkit-transform-style", "preserve-3d");
        const target = getSlideTarget(slide);
        target.style.transformStyle = "preserve-3d";
        target.style.setProperty("-webkit-transform-style", "preserve-3d");
      });

      if (typeof ResizeObserver !== "undefined" && root) {
        resizeObserver = new ResizeObserver(() => {
          applyInteractive3D();
        });
        resizeObserver.observe(root);
      }

      applyInteractive3D();
      emblaApi.on("scroll", applyInteractive3D);
      emblaApi.on("reInit", applyInteractive3D);
      emblaApi.on("slideFocus", applyInteractive3D);
      emblaApi.on("settle", applyInteractive3D);
      emblaApi.on("select", applyInteractive3D);
    },
    destroy: () => {
      if (resizeObserver) {
        resizeObserver.disconnect();
        resizeObserver = null;
      }
      if (emblaApi) {
        emblaApi.off("scroll", applyInteractive3D);
        emblaApi.off("reInit", applyInteractive3D);
        emblaApi.off("slideFocus", applyInteractive3D);
        emblaApi.off("settle", applyInteractive3D);
        emblaApi.off("select", applyInteractive3D);

        const root = emblaApi.rootNode();
        const container = emblaApi.containerNode();
        container.style.transformStyle = "";
        container.style.removeProperty("-webkit-transform-style");
        root.style.perspective = "";
        root.style.removeProperty("-webkit-perspective");

        emblaApi.slideNodes().forEach((slideNode) => {
          const target = getSlideTarget(slideNode);
          target.style.transform = "";
          target.style.transformStyle = "";
          target.style.removeProperty("-webkit-transform-style");
          target.style.opacity = "";
          target.style.visibility = "";
          target.style.boxShadow = "";
          target.style.pointerEvents = "";
          slideNode.style.transformStyle = "";
          slideNode.style.removeProperty("-webkit-transform-style");
          slideNode.style.zIndex = "";
          slideNode.style.pointerEvents = "";
        });
      }
    },
  };
}

/** Alias for interactive3dPlugin */
export const interactive3DPlugin = interactive3dPlugin;

import type { EmblaCarouselType, EmblaPluginType } from "embla-carousel";

import {
  calculateSlideProgresses,
  getSlideTarget,
} from "./utils/slide-progress";

export interface CubePluginOptions {
  /**
   * Whether to render an ambient floor shadow beneath the 3D rotating cube.
   * @defaultValue true
   */
  shadow?: boolean;
  /**
   * CSS brightness shading modifier on receding faces (0 to 1).
   * @defaultValue 0.7
   */
  brightnessModifier?: number;
}

export type CubePluginType = EmblaPluginType;

/**
 * Creates an Embla Carousel plugin that renders a 3D rotating geometric cube.
 */
export function cubePlugin(options: CubePluginOptions = {}): CubePluginType {
  const { shadow = true, brightnessModifier = 0.7 } = options;
  let emblaApi: EmblaCarouselType | undefined;
  let shadowNode: HTMLDivElement | null = null;

  const applyCube = () => {
    if (!emblaApi) return;
    const slides = emblaApi.slideNodes();
    const progresses = calculateSlideProgresses(emblaApi);
    let cubeSize = 300;

    const entries = progresses.map(({ slideIndex, pixelDistance }) => {
      const slideNode = slides[slideIndex];
      if (!slideNode) return null;
      const target = getSlideTarget(slideNode);
      return {
        slideNode,
        target,
        pixelDistance,
        size: target.offsetWidth || 300,
      };
    });

    entries.forEach((entry) => {
      if (!entry) return;
      const { slideNode, target, pixelDistance, size } = entry;
      cubeSize = size;

      const slideProgress = pixelDistance / size;
      const translateX = -pixelDistance;
      const rotateY = slideProgress * 90;
      const zIndex = Math.max(1, 100 - Math.round(Math.abs(slideProgress)));

      target.style.transform = `translate3d(${translateX}px, 0, ${-size / 2}px) rotateY(${rotateY}deg) translateZ(${size / 2}px)`;
      target.style.zIndex = zIndex.toString();
      slideNode.style.zIndex = zIndex.toString();

      const brightness =
        1 - Math.min(Math.abs(slideProgress), 1) * brightnessModifier;
      target.style.filter = `brightness(${Math.max(0.05, brightness)})`;
      target.style.visibility =
        Math.abs(slideProgress) > 1.5 ? "hidden" : "visible";
    });

    if (shadowNode && emblaApi) {
      const scrollProgress = emblaApi.scrollProgress();
      const snapCount = emblaApi.scrollSnapList().length;
      const globalRotate = -scrollProgress * snapCount * 90;
      const shadowOffset = 20;
      const shadowScale = 0.94;
      shadowNode.style.transform = `translate3d(0, ${cubeSize / 2 + shadowOffset}px, ${-cubeSize / 2}px) rotateX(90deg) rotateZ(${globalRotate}deg) scale(${shadowScale})`;
    }
  };

  return {
    name: "cube",
    options: { active: true, ...options },
    init: (embla: EmblaCarouselType) => {
      emblaApi = embla;
      const root = emblaApi.rootNode();
      const container = emblaApi.containerNode();

      container.style.transformStyle = "preserve-3d";
      container.style.setProperty("-webkit-transform-style", "preserve-3d");
      root.style.perspective = "1200px";
      root.style.setProperty("-webkit-perspective", "1200px");
      root.style.transformStyle = "preserve-3d";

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

      // Ambient floor shadow MUST be appended to rootNode (viewport), NOT containerNode (slide track),
      // to prevent Embla from identifying the shadow element as a carousel slide.
      if (shadow && !shadowNode) {
        shadowNode = document.createElement("div");
        shadowNode.setAttribute("data-cube-floor-shadow", "true");
        shadowNode.setAttribute("aria-hidden", "true");
        shadowNode.style.position = "absolute";
        shadowNode.style.left = "0";
        shadowNode.style.top = "0";
        shadowNode.style.width = "100%";
        shadowNode.style.height = "100%";
        shadowNode.style.background = "var(--scrim)";
        shadowNode.style.opacity = "0.55";
        shadowNode.style.filter = "blur(45px)";
        shadowNode.style.borderRadius = "16px";
        shadowNode.style.pointerEvents = "none";
        shadowNode.style.transformOrigin = "50% 50%";
        shadowNode.style.zIndex = "0";
        root.appendChild(shadowNode);
      }

      applyCube();
      emblaApi.on("scroll", applyCube);
      emblaApi.on("reInit", applyCube);
      emblaApi.on("slideFocus", applyCube);
    },
    destroy: () => {
      if (shadowNode?.parentNode) {
        shadowNode.parentNode.removeChild(shadowNode);
        shadowNode = null;
      }
      if (emblaApi) {
        emblaApi.off("scroll", applyCube);
        emblaApi.off("reInit", applyCube);
        emblaApi.off("slideFocus", applyCube);

        const root = emblaApi.rootNode();
        const container = emblaApi.containerNode();
        container.style.transformStyle = "";
        container.style.removeProperty("-webkit-transform-style");
        root.style.perspective = "";
        root.style.removeProperty("-webkit-perspective");
        root.style.transformStyle = "";

        emblaApi.slideNodes().forEach((slideNode) => {
          const target = getSlideTarget(slideNode);
          target.style.transform = "";
          target.style.transformStyle = "";
          target.style.removeProperty("-webkit-transform-style");
          target.style.filter = "";
          target.style.visibility = "";
          target.style.zIndex = "";
          target.style.backfaceVisibility = "";
          target.style.removeProperty("-webkit-backface-visibility");
          target.style.transformOrigin = "";
          slideNode.style.transformStyle = "";
          slideNode.style.removeProperty("-webkit-transform-style");
          slideNode.style.zIndex = "";
          slideNode.style.backfaceVisibility = "";
          slideNode.style.removeProperty("-webkit-backface-visibility");
        });
      }
    },
  };
}

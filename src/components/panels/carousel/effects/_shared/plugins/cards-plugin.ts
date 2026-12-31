import type { EmblaCarouselType, EmblaPluginType } from "embla-carousel";

import {
  calculateSlideProgresses,
  getSlideTarget,
} from "./utils/slide-progress";

export interface CardsPluginOptions {
  /**
   * Vertical stacking offset in pixels between stacked cards.
   * @defaultValue 12
   */
  stackOffset?: number;
  /**
   * Scale step decrement for each stacked card layer.
   * @defaultValue 0.05
   */
  scaleStep?: number;
  /**
   * Maximum visible stacked cards behind the active card.
   * @defaultValue 4
   */
  maxVisible?: number;
}

export type CardsPluginType = EmblaPluginType;

/**
 * Creates an Embla Carousel plugin that renders a stacked card deck.
 */
export function cardsPlugin(options: CardsPluginOptions = {}): CardsPluginType {
  const { stackOffset = 12, scaleStep = 0.05, maxVisible = 4 } = options;
  let emblaApi: EmblaCarouselType | undefined;

  const applyCards = () => {
    if (!emblaApi) return;
    const slides = emblaApi.slideNodes();
    const progresses = calculateSlideProgresses(emblaApi);

    // Batch layout reads before style writes to avoid per-slide forced reflows.
    const entries = progresses.map(
      ({ slideIndex, slideProgress, pixelDistance }) => {
        const slideNode = slides[slideIndex];
        if (!slideNode) return null;
        const target = getSlideTarget(slideNode);
        const slideWidth =
          slideProgress < -0.05 || slideProgress > maxVisible
            ? 0
            : target.offsetWidth || 300;
        return { slideNode, target, slideProgress, pixelDistance, slideWidth };
      },
    );

    entries.forEach((entry) => {
      if (!entry) return;
      const { slideNode, target, slideProgress, pixelDistance, slideWidth } =
        entry;
      const absProgress = Math.abs(slideProgress);
      const isPast = slideProgress < -0.05;

      if (isPast) {
        const translateX = 0;
        const rotateZ = slideProgress * 8;
        const scale = Math.max(0.85, 1 + slideProgress * 0.1);
        const opacity = Math.max(0, 1 + slideProgress * 0.85);

        target.style.transform = `translate3d(${translateX}px, 0, 20px) scale(${scale}) rotateZ(${rotateZ}deg)`;
        target.style.opacity = opacity.toString();
        target.style.visibility = opacity > 0.01 ? "visible" : "hidden";
        target.style.zIndex = "120";
        slideNode.style.zIndex = "120";
        slideNode.style.pointerEvents = "none";
        return;
      }

      if (slideProgress > maxVisible) {
        target.style.visibility = "hidden";
        target.style.opacity = "0";
        slideNode.style.pointerEvents = "none";
        return;
      }

      target.style.visibility = "visible";
      const translateX = -pixelDistance + slideProgress * (slideWidth * 0.08);
      const translateY = -slideProgress * stackOffset;
      const scale = Math.max(0.65, 1 - absProgress * scaleStep);
      const translateZ = -absProgress * 50;
      const rotateZ = slideProgress * 2;
      const zIndex = Math.max(1, 100 - Math.round(absProgress * 10));

      target.style.transform = `translate3d(${translateX}px, ${translateY}px, ${translateZ}px) scale(${scale}) rotateZ(${rotateZ}deg)`;
      target.style.opacity = "1";
      target.style.zIndex = zIndex.toString();
      slideNode.style.zIndex = zIndex.toString();
      slideNode.style.pointerEvents = absProgress < 0.2 ? "auto" : "none";
    });
  };

  return {
    name: "cards",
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
        const target = getSlideTarget(slide);
        target.style.transformStyle = "preserve-3d";
        target.style.setProperty("-webkit-transform-style", "preserve-3d");
      });

      applyCards();
      emblaApi.on("scroll", applyCards);
      emblaApi.on("reInit", applyCards);
      emblaApi.on("slideFocus", applyCards);
    },
    destroy: () => {
      if (emblaApi) {
        emblaApi.off("scroll", applyCards);
        emblaApi.off("reInit", applyCards);
        emblaApi.off("slideFocus", applyCards);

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
          target.style.opacity = "";
          target.style.visibility = "";
          target.style.zIndex = "";
          slideNode.style.transformStyle = "";
          slideNode.style.removeProperty("-webkit-transform-style");
          slideNode.style.zIndex = "";
          slideNode.style.pointerEvents = "";
        });
      }
    },
  };
}

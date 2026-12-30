import type { EmblaCarouselType, EmblaPluginType } from "embla-carousel";

import {
  calculateSlideProgresses,
  getSlideTarget,
} from "./utils/slide-progress";

export interface ScalePluginOptions {
  /**
   * Minimum scale factor applied to peripheral inactive slides (0 to 1).
   * @defaultValue 0.75
   */
  minScale?: number;
  /**
   * Minimum opacity applied to peripheral inactive slides (0 to 1).
   * @defaultValue 0.6
   */
  minOpacity?: number;
}

export type ScalePluginType = EmblaPluginType;

/**
 * Creates an Embla Carousel plugin that smoothly scales and focuses the active center slide.
 */
export function scalePlugin(options: ScalePluginOptions = {}): ScalePluginType {
  const { minScale = 0.75, minOpacity = 0.6 } = options;
  let emblaApi: EmblaCarouselType | undefined;

  const applyScale = () => {
    if (!emblaApi) return;
    const slides = emblaApi.slideNodes();
    const progresses = calculateSlideProgresses(emblaApi);

    progresses.forEach(({ slideIndex, slideProgress }) => {
      const slideNode = slides[slideIndex];
      if (!slideNode) return;

      const target = getSlideTarget(slideNode);
      const absProgress = Math.abs(slideProgress);
      const scale = Math.max(minScale, 1 - absProgress * (1 - minScale));
      const opacity = Math.max(minOpacity, 1 - absProgress * (1 - minOpacity));
      const zIndex = Math.max(1, 100 - Math.round(absProgress * 10));

      target.style.transform = `scale(${scale})`;
      target.style.opacity = opacity.toString();
      target.style.zIndex = zIndex.toString();
      slideNode.style.zIndex = zIndex.toString();
    });
  };

  return {
    name: "scale",
    options: { active: true, ...options },
    init: (embla: EmblaCarouselType) => {
      emblaApi = embla;
      applyScale();
      emblaApi.on("scroll", applyScale);
      emblaApi.on("reInit", applyScale);
      emblaApi.on("slideFocus", applyScale);
    },
    destroy: () => {
      if (emblaApi) {
        emblaApi.off("scroll", applyScale);
        emblaApi.off("reInit", applyScale);
        emblaApi.off("slideFocus", applyScale);
        emblaApi.slideNodes().forEach((slideNode) => {
          const target = getSlideTarget(slideNode);
          target.style.transform = "";
          target.style.opacity = "";
          target.style.zIndex = "";
          slideNode.style.zIndex = "";
        });
      }
    },
  };
}

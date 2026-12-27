import type { EmblaCarouselType, EmblaPluginType } from "embla-carousel";

import {
  calculateSlideProgresses,
  getSlideTarget,
} from "./utils/slide-progress";

export type FadePluginOptions = Record<string, never>;

export type FadePluginType = EmblaPluginType;

/**
 * Creates an Embla Carousel plugin that implements a smooth crossfade effect
 * by stacking slides and modulating opacity based on scroll distance.
 */
export function fadePlugin(options: FadePluginOptions = {}): FadePluginType {
  let emblaApi: EmblaCarouselType | undefined;

  const applyFade = () => {
    if (!emblaApi) return;
    const slides = emblaApi.slideNodes();
    const progresses = calculateSlideProgresses(emblaApi);

    progresses.forEach(({ slideIndex, pixelDistance }) => {
      const slideNode = slides[slideIndex];
      if (!slideNode) return;

      const target = getSlideTarget(slideNode);
      const size = target.offsetWidth || slideNode.offsetWidth || 1;
      const slideProgress = pixelDistance / size;

      const translateX = -pixelDistance;
      const opacity = Math.max(0, 1 - Math.abs(slideProgress));
      const zIndex = Math.max(
        1,
        100 - Math.round(Math.abs(slideProgress) * 10),
      );

      target.style.transform = `translate3d(${translateX}px, 0, 0)`;
      target.style.opacity = opacity.toString();
      target.style.zIndex = zIndex.toString();
      slideNode.style.zIndex = zIndex.toString();

      if (opacity <= 0.005) {
        target.style.visibility = "hidden";
        slideNode.style.pointerEvents = "none";
      } else {
        target.style.visibility = "visible";
        slideNode.style.pointerEvents = opacity > 0.8 ? "auto" : "none";
      }
    });
  };

  return {
    name: "fade",
    options: { active: true, ...options },
    init: (embla: EmblaCarouselType) => {
      emblaApi = embla;
      applyFade();
      emblaApi.on("scroll", applyFade);
      emblaApi.on("reInit", applyFade);
      emblaApi.on("slideFocus", applyFade);
    },
    destroy: () => {
      if (emblaApi) {
        emblaApi.off("scroll", applyFade);
        emblaApi.off("reInit", applyFade);
        emblaApi.off("slideFocus", applyFade);
        emblaApi.slideNodes().forEach((slideNode) => {
          const target = getSlideTarget(slideNode);
          target.style.transform = "";
          target.style.opacity = "";
          target.style.visibility = "";
          target.style.zIndex = "";
          slideNode.style.zIndex = "";
          slideNode.style.pointerEvents = "";
        });
      }
    },
  };
}

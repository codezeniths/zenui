import type { EmblaCarouselType, EmblaPluginType } from "embla-carousel";

import { getSlideTarget } from "./utils/slide-progress";

export interface OpacityPluginOptions {
  /**
   * Minimum opacity for inactive slides.
   * @defaultValue 0.2
   */
  minOpacity?: number;
  /**
   * Base speed factor at which opacity falls off from center.
   * @defaultValue 0.84
   */
  tweenFactor?: number;
  /**
   * Interpolation curve mode:
   * - `liquid`: Smoothstep Hermite polynomial with zero velocity at extrema.
   * - `linear`: Direct linear interpolation.
   * @defaultValue "liquid"
   */
  curve?: "liquid" | "linear";
}

export type OpacityPluginType = EmblaPluginType;

/**
 * Creates an Embla Carousel plugin that modulates slide opacity
 * based on distance from the active viewport center.
 */
export function opacityPlugin(
  options: OpacityPluginOptions = {},
): OpacityPluginType {
  const { minOpacity = 0.2, tweenFactor = 0.84, curve = "liquid" } = options;
  let emblaApi: EmblaCarouselType | undefined;
  let tweenNodes: HTMLElement[] = [];

  const setTweenNodes = (api: EmblaCarouselType): void => {
    tweenNodes = api.slideNodes().map((slideNode) => getSlideTarget(slideNode));
  };

  const applyOpacity = () => {
    if (!emblaApi) return;

    const engine = emblaApi.internalEngine();
    const scrollProgress = emblaApi.scrollProgress();
    const scrollSnaps = emblaApi.scrollSnapList();
    const snapCount = scrollSnaps.length || 1;
    const factor = tweenFactor * snapCount;

    scrollSnaps.forEach((scrollSnap, snapIndex) => {
      const slidesInSnap = engine.slideRegistry[snapIndex] ?? [snapIndex];

      slidesInSnap.forEach((slideIndex: number) => {
        let diffToTarget = scrollSnap - scrollProgress;

        if (engine.options.loop) {
          engine.slideLooper.loopPoints.forEach((loopItem) => {
            const target = loopItem.target();

            if (slideIndex === loopItem.index && target !== 0) {
              const sign = Math.sign(target);
              if (sign === -1) diffToTarget = scrollSnap - (1 + scrollProgress);
              if (sign === 1) diffToTarget = scrollSnap + (1 - scrollProgress);
            }
          });
        }

        const tweenNode = tweenNodes[slideIndex];
        if (!tweenNode) return;

        const normalizedDistance = Math.min(1, Math.abs(diffToTarget * factor));
        const linearFactor = 1 - normalizedDistance;

        let computedOpacity: number;
        if (curve === "liquid") {
          const t = Math.max(0, Math.min(1, linearFactor));
          const liquidFactor = t * t * t * (t * (t * 6 - 15) + 10);
          computedOpacity = minOpacity + (1 - minOpacity) * liquidFactor;
        } else {
          computedOpacity = minOpacity + (1 - minOpacity) * linearFactor;
        }

        tweenNode.style.opacity = computedOpacity.toFixed(4);
      });
    });
  };

  const onReInit = (api: EmblaCarouselType) => {
    setTweenNodes(api);
    applyOpacity();
  };

  return {
    name: "opacity",
    options: { active: true, ...options },
    init: (embla: EmblaCarouselType) => {
      emblaApi = embla;
      setTweenNodes(emblaApi);
      applyOpacity();

      emblaApi.on("scroll", applyOpacity);
      emblaApi.on("reInit", onReInit);
      emblaApi.on("slideFocus", applyOpacity);
    },
    destroy: () => {
      if (emblaApi) {
        emblaApi.off("scroll", applyOpacity);
        emblaApi.off("reInit", onReInit);
        emblaApi.off("slideFocus", applyOpacity);

        tweenNodes.forEach((node) => {
          node.style.opacity = "";
        });
        tweenNodes = [];
      }
    },
  };
}

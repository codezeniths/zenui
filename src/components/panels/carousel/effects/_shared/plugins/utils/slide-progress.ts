import type { EmblaCarouselType } from "embla-carousel";

export interface SlideProgressData {
  slideIndex: number;
  diffToTarget: number;
  slideProgress: number;
  pixelDistance: number;
}

/**
 * Normalizes Embla's global scroll progress into individual slide-relative progress.
 *
 * `slideProgress`:
 * - `0`: Exactly centered/active
 * - `1`: Exactly 1 slide forward in the queue
 * - `-1`: Exactly 1 slide backward in the queue
 */
export function calculateSlideProgresses(
  embla: EmblaCarouselType,
): SlideProgressData[] {
  const engine = embla.internalEngine();
  const scrollProgress = embla.scrollProgress();
  const scrollSnaps = embla.scrollSnapList();
  const scrollableDistance = engine.limit.length;
  const tweenFactor = scrollSnaps.length;
  const slidesCount = embla.slideNodes().length;

  const results: SlideProgressData[] = [];

  scrollSnaps.forEach((scrollSnap, snapIndex) => {
    const slidesInSnap = engine.slideRegistry[snapIndex] ?? [snapIndex];

    slidesInSnap.forEach((slideIndex: number) => {
      if (slideIndex >= slidesCount) return;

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

      const slideProgress = diffToTarget * tweenFactor;
      const pixelDistance = diffToTarget * scrollableDistance;

      results.push({
        slideIndex,
        diffToTarget,
        slideProgress,
        pixelDistance,
      });
    });
  });

  return results;
}

/**
 * Safely resolves the transformable inner element of a slide.
 * Defaults to `[data-slide-target]`, `[data-slot=carousel-item-inner]`,
 * then first child element, falling back to the slide node itself.
 */
export function getSlideTarget(slideNode: HTMLElement): HTMLElement {
  const explicit =
    slideNode.querySelector<HTMLElement>("[data-slide-target]") ??
    slideNode.querySelector<HTMLElement>("[data-slot=carousel-item-inner]");
  if (explicit) return explicit;
  if (slideNode.firstElementChild instanceof HTMLElement) {
    return slideNode.firstElementChild;
  }
  return slideNode;
}

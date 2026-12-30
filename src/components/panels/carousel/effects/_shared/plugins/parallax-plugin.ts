import type { EmblaCarouselType, EmblaPluginType } from "embla-carousel";

import { calculateSlideProgresses } from "./utils/slide-progress";

export interface ParallaxPluginOptions {
  /**
   * Relative displacement factor for parallax layers.
   * @defaultValue 0.2
   */
  parallaxFactor?: number;
  /**
   * CSS selector identifying parallax background/foreground layers within slides.
   * @defaultValue "[data-parallax-layer]"
   */
  selector?: string;
}

export type ParallaxPluginType = EmblaPluginType;

/**
 * Creates an Embla Carousel plugin that coordinates multi-layer spatial parallax,
 * supporting slide background panning, multi-speed content layers, and global parallax elements.
 */
export function parallaxPlugin(
  options: ParallaxPluginOptions = {},
): ParallaxPluginType {
  const { parallaxFactor = 0.2, selector = "[data-parallax-layer]" } = options;
  let emblaApi: EmblaCarouselType | undefined;

  const applyParallax = () => {
    if (!emblaApi) return;
    const slides = emblaApi.slideNodes();
    const progresses = calculateSlideProgresses(emblaApi);
    const snapCount = emblaApi.scrollSnapList().length || 1;

    const root = emblaApi.rootNode();
    const carouselNode = root.closest("[data-slot=carousel]") ?? root;
    const globalLayers = carouselNode.querySelectorAll<HTMLElement>(
      "[data-global-parallax]",
    );
    if (globalLayers.length > 0) {
      const scrollProgress = emblaApi.scrollProgress();
      globalLayers.forEach((layer) => {
        const valStr = layer.getAttribute("data-global-parallax") || "-20";
        const isPercent = valStr.includes("%");
        const numericVal = parseFloat(valStr);
        const translate = scrollProgress * numericVal;
        layer.style.transform = `translate3d(${translate.toFixed(2)}${isPercent ? "%" : "px"}, 0, 0)`;
        layer.style.willChange = "transform";
      });
    }

    progresses.forEach(({ slideIndex, diffToTarget, slideProgress }) => {
      const slideNode = slides[slideIndex];
      if (!slideNode) return;

      const parallaxLayers = slideNode.querySelectorAll<HTMLElement>(selector);
      parallaxLayers.forEach((layer) => {
        const customFactorStr = layer.getAttribute("data-parallax-factor");
        const factor = customFactorStr
          ? parseFloat(customFactorStr)
          : parallaxFactor;
        const tweenFactor = factor * snapCount;
        const translate = diffToTarget * -tweenFactor * 100;
        layer.style.transform = `translate3d(${translate.toFixed(2)}%, 0, 0)`;
        layer.style.willChange = "transform";
      });

      const speedLayers =
        slideNode.querySelectorAll<HTMLElement>("[data-parallax]");
      speedLayers.forEach((layer) => {
        const val = parseFloat(layer.getAttribute("data-parallax") || "0");
        const translate = -slideProgress * val;
        layer.style.transform = `translate3d(${translate.toFixed(1)}px, 0, 0)`;
        layer.style.willChange = "transform";
      });
    });
  };

  return {
    name: "parallax",
    options: { active: true, ...options },
    init: (embla: EmblaCarouselType) => {
      emblaApi = embla;
      applyParallax();
      emblaApi.on("scroll", applyParallax);
      emblaApi.on("reInit", applyParallax);
      emblaApi.on("slideFocus", applyParallax);
    },
    destroy: () => {
      if (emblaApi) {
        emblaApi.off("scroll", applyParallax);
        emblaApi.off("reInit", applyParallax);
        emblaApi.off("slideFocus", applyParallax);

        const root = emblaApi.rootNode();
        const carouselNode = root.closest("[data-slot=carousel]") ?? root;
        const globalLayers = carouselNode.querySelectorAll<HTMLElement>(
          "[data-global-parallax]",
        );
        globalLayers.forEach((layer) => {
          layer.style.transform = "";
          layer.style.willChange = "";
        });

        emblaApi.slideNodes().forEach((slideNode) => {
          const parallaxLayers =
            slideNode.querySelectorAll<HTMLElement>(selector);
          parallaxLayers.forEach((layer) => {
            layer.style.transform = "";
            layer.style.willChange = "";
          });

          const speedLayers =
            slideNode.querySelectorAll<HTMLElement>("[data-parallax]");
          speedLayers.forEach((layer) => {
            layer.style.transform = "";
            layer.style.willChange = "";
          });
        });
      }
    },
  };
}

import type { EmblaCarouselType, EmblaPluginType } from "embla-carousel";

import {
  calculateSlideProgresses,
  getSlideTarget,
} from "./utils/slide-progress";

export interface WheelPluginOptions {
  /**
   * Radial radius of the cylindrical 3D drum in pixels.
   * @defaultValue 240
   */
  radius?: number;
  /**
   * Sensitivity modifier for vertical cursor tilt interaction.
   * @defaultValue 10
   */
  tiltSensitivity?: number;
  /**
   * Perspective distance for 3D drum projection in pixels.
   * @defaultValue 1500
   */
  perspective?: number;
  /**
   * Whether to strictly cull slides on the rear hemisphere of the cylindrical drum.
   * @defaultValue true
   */
  cullBackfaces?: boolean;
  /**
   * Atmospheric depth shading and brightness modulation as cards curve around the drum.
   * @defaultValue true
   */
  depthShading?: boolean;
}

export type WheelPluginType = EmblaPluginType;

/**
 * Creates an Embla Carousel plugin that renders a 3D cylindrical drum carousel
 * with mouse-driven vertical tilt, rear hemisphere culling, and atmospheric depth shading.
 */
export function wheelPlugin(options: WheelPluginOptions = {}): WheelPluginType {
  const {
    radius = 240,
    tiltSensitivity = 10,
    perspective = 1500,
    cullBackfaces = true,
    depthShading = true,
  } = options;

  let emblaApi: EmblaCarouselType | undefined;
  let currentTilt = 0;
  let rootEl: HTMLElement | null = null;

  const applyWheel = () => {
    if (!emblaApi) return;
    const slides = emblaApi.slideNodes();
    const progresses = calculateSlideProgresses(emblaApi);
    const slideCount = slides.length;
    const anglePerSlide = 360 / (slideCount || 1);

    progresses.forEach(({ slideIndex, slideProgress, pixelDistance }) => {
      const slideNode = slides[slideIndex];
      if (!slideNode) return;

      const target = getSlideTarget(slideNode);
      const translateX = -pixelDistance;
      const rotateY = slideProgress * anglePerSlide;
      const normalizedAngle = (((rotateY % 360) + 540) % 360) - 180;
      const absAngle = Math.abs(normalizedAngle);
      const isBack = cullBackfaces && absAngle > 90.0;
      const cosAngle = Math.max(0, Math.cos((normalizedAngle * Math.PI) / 180));
      const zIndex = isBack ? 0 : Math.round(cosAngle * 50) + 1;

      target.style.transform = `translate3d(${translateX.toFixed(2)}px, 0, 0) rotateX(${currentTilt.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateZ(${radius}px)`;
      target.style.zIndex = zIndex.toString();
      slideNode.style.zIndex = zIndex.toString();

      if (isBack) {
        target.style.visibility = "hidden";
        slideNode.style.visibility = "hidden";
        target.style.pointerEvents = "none";
        target.style.opacity = "0";
      } else {
        target.style.visibility = "visible";
        slideNode.style.visibility = "visible";
        target.style.pointerEvents =
          Math.abs(slideProgress) < 0.6 ? "auto" : "none";

        if (depthShading) {
          const depthOpacity = Math.max(0.25, cosAngle);
          target.style.opacity = depthOpacity.toFixed(3);
          const brightness = (0.55 + 0.45 * cosAngle).toFixed(3);
          target.style.filter = `brightness(${brightness})`;
        } else {
          target.style.opacity = "1";
          target.style.filter = "";
        }
      }
    });
  };

  const handleMouseMove = (e: MouseEvent) => {
    if (!rootEl || !emblaApi) return;
    const rect = rootEl.getBoundingClientRect();
    if (!rect.height || rect.height <= 0) return;
    const mouseY = e.clientY - rect.top;
    const normalizedY = (mouseY / rect.height - 0.5) * 2;
    currentTilt = -normalizedY * tiltSensitivity;
    applyWheel();
  };

  const handleMouseLeave = () => {
    currentTilt = 0;
    applyWheel();
  };

  return {
    name: "wheel",
    options: { active: true, ...options },
    init: (embla: EmblaCarouselType) => {
      emblaApi = embla;
      rootEl = emblaApi.rootNode();
      const container = emblaApi.containerNode();

      container.style.transformStyle = "preserve-3d";
      container.style.setProperty("-webkit-transform-style", "preserve-3d");

      rootEl.style.transformStyle = "preserve-3d";
      rootEl.style.overflow = "visible";
      if (perspective) {
        rootEl.style.perspective = `${perspective}px`;
        rootEl.style.setProperty("-webkit-perspective", `${perspective}px`);
      }

      emblaApi.slideNodes().forEach((slide) => {
        slide.style.transformStyle = "preserve-3d";
        slide.style.setProperty("-webkit-transform-style", "preserve-3d");
        slide.style.backfaceVisibility = "hidden";
        slide.style.setProperty("-webkit-backface-visibility", "hidden");

        const target = getSlideTarget(slide);
        target.style.transformStyle = "preserve-3d";
        target.style.setProperty("-webkit-transform-style", "preserve-3d");
        target.style.backfaceVisibility = "hidden";
        target.style.setProperty("-webkit-backface-visibility", "hidden");
      });

      rootEl.addEventListener("mousemove", handleMouseMove);
      rootEl.addEventListener("mouseleave", handleMouseLeave);

      applyWheel();
      emblaApi.on("scroll", applyWheel);
      emblaApi.on("reInit", applyWheel);
      emblaApi.on("slideFocus", applyWheel);
    },
    destroy: () => {
      if (rootEl) {
        rootEl.removeEventListener("mousemove", handleMouseMove);
        rootEl.removeEventListener("mouseleave", handleMouseLeave);
        rootEl.style.transformStyle = "";
        rootEl.style.overflow = "";
        rootEl.style.perspective = "";
        rootEl.style.removeProperty("-webkit-perspective");
        rootEl = null;
      }
      if (emblaApi) {
        emblaApi.off("scroll", applyWheel);
        emblaApi.off("reInit", applyWheel);
        emblaApi.off("slideFocus", applyWheel);

        const container = emblaApi.containerNode();
        container.style.transformStyle = "";
        container.style.removeProperty("-webkit-transform-style");

        emblaApi.slideNodes().forEach((slideNode) => {
          slideNode.style.transformStyle = "";
          slideNode.style.removeProperty("-webkit-transform-style");
          slideNode.style.backfaceVisibility = "";
          slideNode.style.removeProperty("-webkit-backface-visibility");
          slideNode.style.visibility = "";
          slideNode.style.zIndex = "";

          const target = getSlideTarget(slideNode);
          target.style.transform = "";
          target.style.transformStyle = "";
          target.style.removeProperty("-webkit-transform-style");
          target.style.backfaceVisibility = "";
          target.style.removeProperty("-webkit-backface-visibility");
          target.style.visibility = "";
          target.style.opacity = "";
          target.style.filter = "";
          target.style.zIndex = "";
          target.style.pointerEvents = "";
        });
      }
    },
  };
}

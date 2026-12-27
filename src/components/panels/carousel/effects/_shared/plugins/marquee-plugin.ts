import type { EmblaCarouselType, EmblaPluginType } from "embla-carousel";

const EMBLA_TICK_MS = 1000 / 60;

interface MarqueeScrollBody {
  direction: () => number;
  duration: () => number;
  velocity: () => number;
  settled: () => boolean;
  seek: () => MarqueeScrollBody;
  useBaseFriction: () => MarqueeScrollBody;
  useBaseDuration: () => MarqueeScrollBody;
  useFriction: () => MarqueeScrollBody;
  useDuration: () => MarqueeScrollBody;
}

interface MarqueeVector {
  get: () => number;
  set: (value: number | MarqueeVector) => void;
  add: (value: number) => void;
}

interface MarqueeCounter {
  get: () => number;
  set: (value: number) => void;
}

interface MarqueeInternalEngine {
  location: MarqueeVector;
  previousLocation: MarqueeVector;
  offsetLocation: MarqueeVector;
  target: MarqueeVector;
  scrollTarget: {
    byDistance: (distance: number, snap: boolean) => { index: number };
  };
  index: MarqueeCounter;
  indexPrevious: MarqueeCounter;
  limit: {
    reachedMin: (n: number) => boolean;
    reachedMax: (n: number) => boolean;
    constrain: (n: number) => number;
  };
  options: {
    loop: boolean;
    watchDrag: unknown;
  };
  scrollBody: MarqueeScrollBody;
  animation: {
    start: () => void;
  };
  ownerWindow: Window;
  eventStore: {
    add: (
      node: EventTarget,
      type: string,
      handler: EventListenerOrEventListenerObject,
    ) => void;
  };
}

export interface MarqueePluginOptions {
  /**
   * Continuous cruising scroll speed in pixels per 60Hz tick.
   * @defaultValue 1.5
   */
  speed?: number;
  /**
   * Direction of the marquee stream.
   * @defaultValue "forward"
   */
  direction?: "forward" | "backward";
  /**
   * Delay in milliseconds before continuous scrolling begins on init.
   * @defaultValue 1000
   */
  startDelay?: number;
  /**
   * Start scrolling automatically on mount.
   * @defaultValue true
   */
  playOnInit?: boolean;
  /**
   * Stop immediately on pointer interaction instead of resuming after settle.
   * @defaultValue false
   */
  stopOnInteraction?: boolean;
  /**
   * Gradually decelerate the marquee when hovering until stopping completely.
   * @defaultValue true
   */
  stopOnMouseEnter?: boolean;
  /**
   * Duration in milliseconds to decelerate from full speed to zero on hover.
   * @defaultValue 10000
   */
  hoverStopDuration?: number;
  /**
   * Duration in milliseconds to smoothly accelerate back to full speed on mouse leave.
   * @defaultValue 1200
   */
  hoverResumeDuration?: number;
  /**
   * Gradually decelerate when keyboard focus enters a slide.
   * @defaultValue true
   */
  stopOnFocusIn?: boolean;
  /**
   * Optional resolver for the container element that receives pointer hover events.
   */
  rootNode?: ((emblaRoot: HTMLElement) => HTMLElement) | null;
}

export type MarqueePluginType = EmblaPluginType & {
  play: (startDelayOverride?: number) => void;
  stop: () => void;
  reset: () => void;
  isPlaying: () => boolean;
};

/**
 * Computes C1-continuous velocity multiplier in `[0, 1]` from normalized stop progress
 * (`0` = full cruising speed, `1` = stopped). Smoothly enters and exits deceleration with
 * zero derivative discontinuities (`dv/dt = 0` at both ends).
 */
export function computeMarqueeVelocityFactor(stopProgress: number): number {
  const clamped = Math.min(1, Math.max(0, stopProgress));
  return 0.5 * (1 + Math.cos(Math.PI * clamped));
}

function getEngine(api: EmblaCarouselType): MarqueeInternalEngine {
  return api.internalEngine() as unknown as MarqueeInternalEngine;
}

/**
 * Embla Carousel plugin that drives continuous marquee scrolling with
 * progressive momentum deceleration on hover and smooth spin-up on mouse leave.
 */
export function marqueePlugin(
  options: MarqueePluginOptions = {},
): MarqueePluginType {
  const {
    speed = 1.5,
    direction = "forward",
    startDelay: initialStartDelay = 1000,
    playOnInit = true,
    stopOnInteraction = false,
    stopOnMouseEnter = true,
    hoverStopDuration = 10000,
    hoverResumeDuration = 1200,
    stopOnFocusIn = true,
    rootNode = null,
  } = options;

  let emblaApi: EmblaCarouselType | undefined;
  let defaultScrollBody: MarqueeScrollBody | undefined;
  let destroyed = false;
  let autoScrollActive = false;
  let mouseIsOver = false;
  let focusIsIn = false;
  let timerId = 0;
  let startDelay = initialStartDelay;
  let stopProgress = 0;

  const isBraking = () =>
    (stopOnMouseEnter && mouseIsOver) || (stopOnFocusIn && focusIsIn);

  const stopAutoScroll = () => {
    if (destroyed || !emblaApi || !autoScrollActive) return;

    const engine = getEngine(emblaApi);
    if (defaultScrollBody) {
      engine.scrollBody = defaultScrollBody;
    }
    engine.ownerWindow.clearTimeout(timerId);
    timerId = 0;
    autoScrollActive = false;
  };

  const createMarqueeBehaviour = (
    engine: MarqueeInternalEngine,
  ): MarqueeScrollBody => {
    const {
      location,
      previousLocation,
      offsetLocation,
      target,
      scrollTarget,
      index,
      indexPrevious,
      limit: { reachedMin, reachedMax, constrain },
      options: { loop },
    } = engine;

    const directionSign = direction === "forward" ? -1 : 1;
    const stopStep =
      hoverStopDuration > 0 ? EMBLA_TICK_MS / hoverStopDuration : 1;
    const resumeStep =
      hoverResumeDuration > 0 ? EMBLA_TICK_MS / hoverResumeDuration : 1;
    const noop = () => self;

    let bodyVelocity = 0;
    let scrollDirection = 0;
    let rawLocation = location.get();
    let rawLocationPrevious = rawLocation;
    let hasSettled = false;

    const seek = () => {
      const braking = isBraking();

      if (braking) {
        stopProgress = Math.min(1, stopProgress + stopStep);
      } else {
        stopProgress = Math.max(0, stopProgress - resumeStep);
      }

      const velocityFactor = computeMarqueeVelocityFactor(stopProgress);
      previousLocation.set(location);
      bodyVelocity = directionSign * speed * velocityFactor;

      if (velocityFactor > 0.0001) {
        rawLocation += bodyVelocity;
        location.add(bodyVelocity);
        target.set(location);
      }

      const directionDiff = rawLocation - rawLocationPrevious;
      scrollDirection = Math.sign(directionDiff);
      rawLocationPrevious = rawLocation;

      const currentIndex = scrollTarget.byDistance(0, false).index;
      if (index.get() !== currentIndex) {
        indexPrevious.set(index.get());
        index.set(currentIndex);
        emblaApi?.emit("select");
      }

      const reachedEnd =
        direction === "forward"
          ? reachedMin(offsetLocation.get())
          : reachedMax(offsetLocation.get());

      if (!loop && reachedEnd) {
        hasSettled = true;
        const constrainedLocation = constrain(location.get());
        location.set(constrainedLocation);
        target.set(location);
        stopAutoScroll();
      } else {
        hasSettled = braking && stopProgress >= 1;
      }

      return self;
    };

    const self: MarqueeScrollBody = {
      direction: () => scrollDirection,
      duration: () => -1,
      velocity: () => bodyVelocity,
      settled: () => hasSettled,
      seek,
      useBaseFriction: noop,
      useBaseDuration: noop,
      useFriction: noop,
      useDuration: noop,
    };

    return self;
  };

  const startAutoScroll = (overrideDelay?: number) => {
    if (destroyed || !emblaApi) return;
    if (autoScrollActive) return;

    const engine = getEngine(emblaApi);
    const delay = overrideDelay ?? startDelay;

    autoScrollActive = true;
    timerId = engine.ownerWindow.setTimeout(() => {
      if (destroyed) return;
      engine.scrollBody = createMarqueeBehaviour(engine);
      engine.animation.start();
    }, delay);
  };

  const settle = () => {
    emblaApi?.off("settle", settle);
    startAutoScroll(0);
  };

  const pointerDown = () => {
    stopAutoScroll();
  };

  const pointerUp = () => {
    if (!stopOnInteraction) {
      emblaApi?.on("settle", settle);
    }
  };

  const ensureRunningLoop = () => {
    if (destroyed || !emblaApi) return;
    const engine = getEngine(emblaApi);
    if (autoScrollActive) {
      engine.animation.start();
    } else if (!stopOnInteraction) {
      startAutoScroll(0);
    }
  };

  const mouseEnter = () => {
    mouseIsOver = true;
  };

  const mouseLeave = () => {
    mouseIsOver = false;
    ensureRunningLoop();
  };

  const focusIn = () => {
    focusIsIn = true;
  };

  const focusOut = () => {
    focusIsIn = false;
    ensureRunningLoop();
  };

  const init = (emblaApiInstance: EmblaCarouselType) => {
    emblaApi = emblaApiInstance;
    if (emblaApi.scrollSnapList().length <= 1) return;

    destroyed = false;
    const engine = getEngine(emblaApi);
    defaultScrollBody = engine.scrollBody;

    const emblaRoot = emblaApi.rootNode();
    const targetRoot = rootNode ? rootNode(emblaRoot) : emblaRoot;
    const isDraggable = Boolean(engine.options.watchDrag);

    if (isDraggable) {
      emblaApi.on("pointerDown", pointerDown);
    }
    if (isDraggable && !stopOnInteraction) {
      emblaApi.on("pointerUp", pointerUp);
    }
    if (stopOnMouseEnter) {
      engine.eventStore.add(targetRoot, "mouseenter", mouseEnter);
      engine.eventStore.add(targetRoot, "mouseleave", mouseLeave);
    }
    if (stopOnFocusIn) {
      engine.eventStore.add(emblaApi.containerNode(), "focusin", focusIn);
      engine.eventStore.add(emblaApi.containerNode(), "focusout", focusOut);
    }

    if (playOnInit) {
      startAutoScroll();
    }
  };

  const destroy = () => {
    if (!emblaApi) return;
    emblaApi
      .off("pointerDown", pointerDown)
      .off("pointerUp", pointerUp)
      .off("settle", settle);
    stopAutoScroll();
    destroyed = true;
    autoScrollActive = false;
  };

  return {
    name: "marquee",
    options: { active: true, ...options },
    init,
    destroy,
    play: (startDelayOverride?: number) => {
      if (typeof startDelayOverride !== "undefined") {
        startDelay = startDelayOverride;
      }
      startAutoScroll(startDelayOverride);
    },
    stop: () => stopAutoScroll(),
    reset: () => {
      if (autoScrollActive) {
        stopAutoScroll();
        emblaApi?.on("settle", settle);
      }
    },
    isPlaying: () => autoScrollActive,
  };
}

"use client";

import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Pause,
  Play,
} from "lucide-react";
import {
  createContext,
  type KeyboardEvent,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import type { EmblaCarouselType } from "embla-carousel";
import { Slot } from "@radix-ui/react-slot";
import useEmblaCarousel from "embla-carousel-react";

import { Button } from "#components/primitives/button";
import { cn } from "#lib/cn";
import { Typography } from "#components/primitives/typography";

import type {
  CarouselAutoplayToggleProps,
  CarouselContentProps,
  CarouselContextValue,
  CarouselDotsProps,
  CarouselItemProps,
  CarouselNextProps,
  CarouselPreviousProps,
  CarouselProgressProps,
  CarouselProps,
  CarouselThumbProps,
  CarouselThumbsProps,
} from "./types";
import {
  carouselItemVariants,
  carouselNavButtonVariants,
  carouselProgressIndicatorVariants,
  carouselProgressRootVariants,
  carouselTrackVariants,
  carouselVariants,
  carouselViewportVariants,
} from "./carousel.variants";

interface PlayableEventEmitter {
  on: (event: string, handler: () => void) => void;
  off: (event: string, handler: () => void) => void;
}

interface PlayablePlugin {
  isPlaying?: () => boolean;
  play?: () => void;
  stop?: () => void;
}

function getPlayablePlugin(
  embla: EmblaCarouselType | undefined,
): PlayablePlugin | undefined {
  if (!embla) return undefined;
  const plugins = embla.plugins() as Record<string, unknown>;
  const candidate = plugins.autoplay ?? plugins.autoScroll;
  if (candidate && typeof candidate === "object") {
    return candidate;
  }
  return undefined;
}

function isEditableTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  if (target.isContentEditable) return true;
  const tag = target.tagName;
  return tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT";
}

const CarouselContext = createContext<CarouselContextValue | null>(null);

export function useCarousel(): CarouselContextValue {
  const context = useContext(CarouselContext);
  if (!context) {
    throw new Error(
      "useCarousel must be used within a <Carousel /> container component.",
    );
  }
  return context;
}

export function Carousel({
  orientation = "horizontal",
  effect = "none",
  opts,
  setApi,
  plugins,
  className,
  children,
  ref,
  ...props
}: CarouselProps) {
  const [carouselRef, api] = useEmblaCarousel(
    {
      ...opts,
      axis: orientation === "vertical" ? "y" : "x",
    },
    plugins,
  );

  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [scrollSnaps, setScrollSnaps] = useState<number[]>([]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasAutoplay, setHasAutoplay] = useState(false);

  const syncPlayState = useCallback((embla: EmblaCarouselType) => {
    const playable = getPlayablePlugin(embla);
    setHasAutoplay(Boolean(playable));
    setIsPlaying(
      typeof playable?.isPlaying === "function" ? playable.isPlaying() : false,
    );
  }, []);

  const onSelect = useCallback((embla: EmblaCarouselType) => {
    setSelectedIndex(embla.selectedScrollSnap());
    setCanScrollPrev(embla.canScrollPrev());
    setCanScrollNext(embla.canScrollNext());
  }, []);

  const onInit = useCallback(
    (embla: EmblaCarouselType) => {
      setScrollSnaps(embla.scrollSnapList());
      setSelectedIndex(embla.selectedScrollSnap());
      setCanScrollPrev(embla.canScrollPrev());
      setCanScrollNext(embla.canScrollNext());
      syncPlayState(embla);
    },
    [syncPlayState],
  );

  useEffect(() => {
    if (!api) return;
    setApi?.(api);
    const rafId = requestAnimationFrame(() => {
      onInit(api);
    });

    const onPlay = () => setIsPlaying(true);
    const onStop = () => setIsPlaying(false);
    const emitter = api as unknown as PlayableEventEmitter;
    let boundAutoplay = false;
    let boundAutoScroll = false;

    const bindPlayableEvents = (embla: EmblaCarouselType) => {
      const registeredPlugins = embla.plugins() as Record<string, unknown>;
      if (registeredPlugins.autoplay && !boundAutoplay) {
        emitter.on("autoplay:play", onPlay);
        emitter.on("autoplay:stop", onStop);
        boundAutoplay = true;
      }
      if (registeredPlugins.autoScroll && !boundAutoScroll) {
        emitter.on("autoScroll:play", onPlay);
        emitter.on("autoScroll:stop", onStop);
        boundAutoScroll = true;
      }
    };

    const handleReInit = (embla: EmblaCarouselType) => {
      bindPlayableEvents(embla);
      onInit(embla);
    };

    api.on("select", onSelect);
    api.on("reInit", handleReInit);
    api.on("init", handleReInit);
    bindPlayableEvents(api);

    return () => {
      cancelAnimationFrame(rafId);
      api.off("select", onSelect);
      api.off("reInit", handleReInit);
      api.off("init", handleReInit);
      if (boundAutoplay) {
        emitter.off("autoplay:play", onPlay);
        emitter.off("autoplay:stop", onStop);
      }
      if (boundAutoScroll) {
        emitter.off("autoScroll:play", onPlay);
        emitter.off("autoScroll:stop", onStop);
      }
    };
  }, [api, setApi, onSelect, onInit]);

  const scrollPrev = useCallback(() => api?.scrollPrev(), [api]);
  const scrollNext = useCallback(() => api?.scrollNext(), [api]);
  const scrollTo = useCallback(
    (index: number, jump?: boolean) => api?.scrollTo(index, jump),
    [api],
  );

  const toggleAutoplay = useCallback(() => {
    const playable = getPlayablePlugin(api);
    if (!playable) return;
    const playing =
      typeof playable.isPlaying === "function" ? playable.isPlaying() : false;
    if (playing) {
      playable.stop?.();
      setIsPlaying(false);
    } else {
      playable.play?.();
      setIsPlaying(true);
    }
  }, [api]);

  const handleKeyDown = useCallback(
    (event: KeyboardEvent<HTMLDivElement>) => {
      if (isEditableTarget(event.target)) return;
      if (orientation === "horizontal") {
        if (event.key === "ArrowLeft") {
          event.preventDefault();
          scrollPrev();
        } else if (event.key === "ArrowRight") {
          event.preventDefault();
          scrollNext();
        }
      } else {
        if (event.key === "ArrowUp") {
          event.preventDefault();
          scrollPrev();
        } else if (event.key === "ArrowDown") {
          event.preventDefault();
          scrollNext();
        }
      }
    },
    [orientation, scrollPrev, scrollNext],
  );

  return (
    <CarouselContext.Provider
      value={{
        carouselRef,
        api,
        opts,
        scrollPrev,
        scrollNext,
        canScrollPrev,
        canScrollNext,
        selectedIndex,
        scrollSnaps,
        scrollTo,
        orientation,
        effect,
        isPlaying,
        hasAutoplay,
        toggleAutoplay,
      }}
    >
      {/* WAI-ARIA Carousel APG places arrow-key handling on the carousel region */}
      {/* eslint-disable-next-line jsx-a11y/no-noninteractive-element-interactions */}
      <div
        ref={ref}
        role="region"
        aria-roledescription="carousel"
        // eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex
        tabIndex={0}
        onKeyDown={handleKeyDown}
        className={cn(carouselVariants({ orientation }), className)}
        data-slot="carousel"
        data-orientation={orientation}
        data-effect={effect !== "none" ? effect : undefined}
        {...props}
      >
        {children}
      </div>
    </CarouselContext.Provider>
  );
}

export function CarouselContent({
  asChild = false,
  effect: propEffect,
  viewportClassName,
  className,
  children,
  ref,
  ...props
}: CarouselContentProps) {
  const { carouselRef, orientation, effect: contextEffect } = useCarousel();
  const effect = propEffect ?? contextEffect ?? "none";
  const Comp = asChild ? Slot : "div";

  return (
    <div
      ref={carouselRef}
      className={cn(
        carouselViewportVariants({ orientation, effect }),
        viewportClassName,
      )}
      data-slot="carousel-viewport"
      data-effect={effect !== "none" ? effect : undefined}
    >
      <Comp
        ref={ref}
        className={cn(
          carouselTrackVariants({ orientation, effect }),
          className,
        )}
        data-slot="carousel-track"
        {...props}
      >
        {children}
      </Comp>
    </div>
  );
}

export function CarouselItem({
  asChild = false,
  effect: propEffect,
  className,
  children,
  ref,
  ...props
}: CarouselItemProps) {
  const { orientation, effect: contextEffect } = useCarousel();
  const effect = propEffect ?? contextEffect ?? "none";
  const Comp = asChild ? Slot : "div";

  return (
    <Comp
      ref={ref}
      role="group"
      aria-roledescription="slide"
      data-slot="carousel-item"
      data-effect={effect !== "none" ? effect : undefined}
      className={cn(carouselItemVariants({ orientation, effect }), className)}
      {...props}
    >
      {asChild || effect === "none" ? (
        children
      ) : (
        <div
          data-slot="carousel-item-inner"
          className="zen-carousel-preserve-3d size-full"
        >
          {children}
        </div>
      )}
    </Comp>
  );
}

export function CarouselPrevious({
  asChild = false,
  placement = "outside",
  variant = "outline",
  size = "icon-md-full",
  className,
  children,
  ref,
  ...props
}: CarouselPreviousProps) {
  const { orientation, scrollPrev, canScrollPrev } = useCarousel();

  if (asChild) {
    return (
      <Slot
        ref={ref}
        data-slot="carousel-previous"
        data-placement={placement}
        aria-label="Previous slide"
        aria-disabled={!canScrollPrev}
        onClick={scrollPrev}
        {...props}
      >
        {children}
      </Slot>
    );
  }

  return (
    <Button
      ref={ref}
      type="button"
      variant={variant}
      size={size}
      radius="full"
      disabled={!canScrollPrev}
      onClick={scrollPrev}
      aria-label="Previous slide"
      data-slot="carousel-previous"
      data-placement={placement}
      className={cn(
        carouselNavButtonVariants({ orientation, placement, position: "prev" }),
        className,
      )}
      {...props}
    >
      {children ??
        (orientation === "vertical" ? (
          <ChevronUp aria-hidden="true" className="size-4 shrink-0" />
        ) : (
          <ChevronLeft aria-hidden="true" className="size-4 shrink-0" />
        ))}
    </Button>
  );
}

export function CarouselNext({
  asChild = false,
  placement = "outside",
  variant = "outline",
  size = "icon-md-full",
  className,
  children,
  ref,
  ...props
}: CarouselNextProps) {
  const { orientation, scrollNext, canScrollNext } = useCarousel();

  if (asChild) {
    return (
      <Slot
        ref={ref}
        data-slot="carousel-next"
        data-placement={placement}
        aria-label="Next slide"
        aria-disabled={!canScrollNext}
        onClick={scrollNext}
        {...props}
      >
        {children}
      </Slot>
    );
  }

  return (
    <Button
      ref={ref}
      type="button"
      variant={variant}
      size={size}
      radius="full"
      disabled={!canScrollNext}
      onClick={scrollNext}
      aria-label="Next slide"
      data-slot="carousel-next"
      data-placement={placement}
      className={cn(
        carouselNavButtonVariants({ orientation, placement, position: "next" }),
        className,
      )}
      {...props}
    >
      {children ??
        (orientation === "vertical" ? (
          <ChevronDown aria-hidden="true" className="size-4 shrink-0" />
        ) : (
          <ChevronRight aria-hidden="true" className="size-4 shrink-0" />
        ))}
    </Button>
  );
}

export function CarouselDots({
  variant = "bullets",
  renderDot,
  className,
  ref,
  ...props
}: CarouselDotsProps) {
  const { scrollSnaps, selectedIndex, scrollTo } = useCarousel();

  if (scrollSnaps.length <= 1) return null;

  if (variant === "fraction") {
    return (
      <div
        ref={ref}
        data-slot="carousel-dots"
        data-variant="fraction"
        className={cn(
          "bg-section text-section-foreground border-line inline-flex items-center justify-center rounded-full border px-3 py-1",
          className,
        )}
        {...props}
      >
        <Typography<"span">
          as="span"
          variant="subtext"
          className="text-section-foreground font-mono text-xs font-medium select-none"
        >
          {selectedIndex + 1}{" "}
          <Typography<"span">
            as="span"
            className="text-section-foreground-muted"
          >
            /
          </Typography>{" "}
          {scrollSnaps.length}
        </Typography>
      </div>
    );
  }

  return (
    <div
      ref={ref}
      role="tablist"
      aria-label="Slides"
      data-slot="carousel-dots"
      data-variant={variant}
      className={cn(
        "flex items-center justify-center gap-2 py-2 select-none",
        className,
      )}
      {...props}
    >
      {scrollSnaps.map((_, index) => {
        const isActive = index === selectedIndex;

        if (renderDot) {
          return (
            <Button
              key={index}
              variant="unstyled"
              size="unstyled"
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-label={`Go to slide ${index + 1}`}
              onClick={() => scrollTo(index)}
              className="focus-visible:outline-halo cursor-pointer rounded-full focus-visible:outline-2 focus-visible:outline-offset-2"
            >
              {renderDot(index, isActive)}
            </Button>
          );
        }

        if (variant === "bars") {
          return (
            <Button
              key={index}
              variant="unstyled"
              size="unstyled"
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-label={`Go to slide ${index + 1}`}
              onClick={() => scrollTo(index)}
              className={cn(
                "focus-visible:outline-halo h-1.5 cursor-pointer rounded-full transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2",
                isActive
                  ? "bg-primary w-8"
                  : "bg-control hover:bg-foreground-muted w-4",
              )}
            />
          );
        }

        return (
          <Button
            key={index}
            variant="unstyled"
            size="unstyled"
            type="button"
            role="tab"
            aria-selected={isActive}
            aria-label={`Go to slide ${index + 1}`}
            onClick={() => scrollTo(index)}
            className={cn(
              "focus-visible:outline-halo cursor-pointer rounded-full transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2",
              isActive
                ? "bg-primary h-2 w-5"
                : "bg-control hover:bg-foreground-muted size-2",
            )}
          />
        );
      })}
    </div>
  );
}

export function CarouselProgress({
  color = "primary",
  mode = "steps",
  size = "md",
  showLabel = false,
  className,
  ref,
  ...props
}: CarouselProgressProps) {
  const { api, scrollSnaps, selectedIndex } = useCarousel();
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    if (!api || mode !== "continuous") return;
    const onScroll = () => {
      setScrollProgress(Math.max(0, Math.min(1, api.scrollProgress())));
    };

    const rafId = requestAnimationFrame(onScroll);
    api.on("scroll", onScroll);
    api.on("reInit", onScroll);
    return () => {
      cancelAnimationFrame(rafId);
      api.off("scroll", onScroll);
      api.off("reInit", onScroll);
    };
  }, [api, mode]);

  const totalSnaps = scrollSnaps.length;
  const stepRatio = totalSnaps > 0 ? (selectedIndex + 1) / totalSnaps : 0;
  const ratio = mode === "steps" ? stepRatio : scrollProgress;
  const percent = Math.round(ratio * 100);
  const valueText =
    mode === "steps" && totalSnaps > 0
      ? `Slide ${selectedIndex + 1} of ${totalSnaps}`
      : `${percent}%`;

  const bar = (
    <div
      ref={ref}
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={percent}
      aria-valuetext={valueText}
      aria-label="Carousel scroll progress"
      data-slot="carousel-progress"
      data-mode={mode}
      className={cn(carouselProgressRootVariants({ size }), className)}
      {...props}
    >
      <div
        data-slot="carousel-progress-indicator"
        className={cn(carouselProgressIndicatorVariants({ color }))}
        style={{
          transform: `translateX(-${(1 - ratio) * 100}%)`,
        }}
      />
    </div>
  );

  if (!showLabel) return bar;

  return (
    <div className="flex w-full items-center gap-3">
      {bar}
      <Typography<"span">
        as="span"
        className="text-foreground-muted shrink-0 font-mono text-xs tabular-nums select-none"
      >
        {mode === "steps" && totalSnaps > 0
          ? `${selectedIndex + 1} / ${totalSnaps}`
          : `${percent}%`}
      </Typography>
    </div>
  );
}

export function CarouselAutoplayToggle({
  asChild = false,
  variant = "outline",
  size = "sm",
  className,
  children,
  ref,
  ...props
}: CarouselAutoplayToggleProps) {
  const { isPlaying, hasAutoplay, toggleAutoplay } = useCarousel();

  if (asChild) {
    return (
      <Slot
        ref={ref}
        data-slot="carousel-autoplay-toggle"
        data-playing={isPlaying}
        aria-label={isPlaying ? "Pause carousel" : "Play carousel"}
        aria-disabled={!hasAutoplay}
        onClick={toggleAutoplay}
        {...props}
      >
        {children}
      </Slot>
    );
  }

  return (
    <Button
      ref={ref}
      type="button"
      variant={variant}
      size={size}
      disabled={!hasAutoplay}
      onClick={toggleAutoplay}
      aria-label={isPlaying ? "Pause carousel" : "Play carousel"}
      aria-pressed={isPlaying}
      data-slot="carousel-autoplay-toggle"
      data-playing={isPlaying}
      className={cn("gap-1.5 rounded-full", className)}
      {...props}
    >
      {children ?? (
        <>
          {isPlaying ? (
            <Pause aria-hidden="true" className="size-3.5 shrink-0" />
          ) : (
            <Play aria-hidden="true" className="size-3.5 shrink-0" />
          )}
          <Typography<"span"> as="span" variant="caption">
            {isPlaying ? "Pause" : "Play"}
          </Typography>
        </>
      )}
    </Button>
  );
}

export function CarouselThumbs({
  asChild = false,
  className,
  children,
  ref,
  ...props
}: CarouselThumbsProps) {
  const Comp = asChild ? Slot : "div";

  return (
    <Comp
      ref={ref}
      role="tablist"
      aria-label="Slide thumbnails"
      data-slot="carousel-thumbs"
      className={cn(
        "flex flex-wrap items-center justify-center gap-2 pt-3 select-none",
        className,
      )}
      {...props}
    >
      {children}
    </Comp>
  );
}

export function CarouselThumb({
  index,
  active,
  asChild = false,
  className,
  children,
  ref,
  ...props
}: CarouselThumbProps) {
  const { selectedIndex, scrollTo } = useCarousel();
  const isSelected = active !== undefined ? active : selectedIndex === index;

  if (asChild) {
    return (
      <Slot
        ref={ref}
        role="tab"
        aria-selected={isSelected}
        aria-label={`Select slide ${index + 1}`}
        data-slot="carousel-thumb"
        data-selected={isSelected}
        onClick={() => scrollTo(index)}
        className={cn(
          "focus-visible:outline-halo cursor-pointer overflow-hidden rounded-lg border-2 transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2",
          isSelected
            ? "border-primary ring-halo scale-105 opacity-100 ring-1"
            : "border-line hover:border-control opacity-60 hover:opacity-90",
          className,
        )}
        {...props}
      >
        {children}
      </Slot>
    );
  }

  return (
    <Button
      ref={ref}
      variant="unstyled"
      size="unstyled"
      type="button"
      role="tab"
      aria-selected={isSelected}
      aria-label={`Select slide ${index + 1}`}
      data-slot="carousel-thumb"
      data-selected={isSelected}
      onClick={() => scrollTo(index)}
      className={cn(
        "focus-visible:outline-halo cursor-pointer overflow-hidden rounded-lg border-2 transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2",
        isSelected
          ? "border-primary ring-halo scale-105 opacity-100 ring-1"
          : "border-line hover:border-control opacity-60 hover:opacity-90",
        className,
      )}
      {...props}
    >
      {children}
    </Button>
  );
}

"use client";

import type * as React from "react";
import {
  AnimatePresence,
  motion,
  type MotionProps,
  useReducedMotion,
  type Variants,
} from "motion/react";

import {
  type TextTag,
  Typography,
  type TypographyOwnProps,
} from "../typography";
import { cn } from "#lib/cn";

export type TextAnimateType = "text" | "word" | "character" | "line";
export type TextAnimateVariant =
  | "fadeIn"
  | "blurIn"
  | "blurInUp"
  | "blurInDown"
  | "slideUp"
  | "slideDown"
  | "slideLeft"
  | "slideRight"
  | "scaleUp"
  | "scaleDown";

export interface TextAnimateProps
  extends TypographyOwnProps, Omit<MotionProps, "children" | "variants"> {
  /**
   * Optional forwarded ref to the root element.
   */
  ref?: React.Ref<HTMLElement> | undefined;
  /**
   * The text content (or child element when `asChild` is true) to animate.
   */
  children: React.ReactNode;
  /**
   * Class name to be applied to each segment (character, word, line).
   */
  segmentClassName?: string | undefined;
  /**
   * Delay before animation begins (in seconds).
   * @defaultValue 0
   */
  delay?: number | undefined;
  /**
   * Total duration for the staggered animation.
   * @defaultValue 0.3
   */
  duration?: number | undefined;
  /**
   * Custom motion variants for animation override.
   */
  variants?: Variants | undefined;
  /**
   * Granularity of animation splitting ("character" | "word" | "line" | "text").
   * @defaultValue "word"
   */
  by?: TextAnimateType | undefined;
  /**
   * Whether to trigger animation only when scrolled into view.
   * @defaultValue true
   */
  startOnView?: boolean | undefined;
  /**
   * Whether to animate only once on initial view.
   * @defaultValue false
   */
  once?: boolean | undefined;
  /**
   * Animation preset.
   * @defaultValue "fadeIn"
   */
  animation?: TextAnimateVariant | undefined;
  /**
   * Render screen-reader backup text.
   * @defaultValue true
   */
  accessible?: boolean | undefined;
  className?: string | undefined;
}

const staggerTimings: Record<TextAnimateType, number> = {
  text: 0.06,
  word: 0.05,
  character: 0.03,
  line: 0.06,
};

const defaultContainerVariants: Variants = {
  hidden: { opacity: 1 },
  show: {
    opacity: 1,
    transition: {
      delayChildren: 0,
      staggerChildren: 0.05,
    },
  },
  exit: {
    opacity: 0,
    transition: {
      staggerChildren: 0.05,
      staggerDirection: -1,
    },
  },
};

const defaultItemAnimationVariants: Record<
  TextAnimateVariant,
  { container: Variants; item: Variants }
> = {
  fadeIn: {
    container: defaultContainerVariants,
    item: {
      hidden: { opacity: 0, y: 20 },
      show: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.3 },
      },
      exit: {
        opacity: 0,
        y: 20,
        transition: { duration: 0.3 },
      },
    },
  },
  blurIn: {
    container: defaultContainerVariants,
    item: {
      hidden: { opacity: 0, filter: "blur(10px)" },
      show: {
        opacity: 1,
        filter: "blur(0px)",
        transition: { duration: 0.3 },
      },
      exit: {
        opacity: 0,
        filter: "blur(10px)",
        transition: { duration: 0.3 },
      },
    },
  },
  blurInUp: {
    container: defaultContainerVariants,
    item: {
      hidden: { opacity: 0, filter: "blur(10px)", y: 20 },
      show: {
        opacity: 1,
        filter: "blur(0px)",
        y: 0,
        transition: {
          y: { duration: 0.3 },
          opacity: { duration: 0.4 },
          filter: { duration: 0.3 },
        },
      },
      exit: {
        opacity: 0,
        filter: "blur(10px)",
        y: 20,
        transition: {
          y: { duration: 0.3 },
          opacity: { duration: 0.4 },
          filter: { duration: 0.3 },
        },
      },
    },
  },
  blurInDown: {
    container: defaultContainerVariants,
    item: {
      hidden: { opacity: 0, filter: "blur(10px)", y: -20 },
      show: {
        opacity: 1,
        filter: "blur(0px)",
        y: 0,
        transition: {
          y: { duration: 0.3 },
          opacity: { duration: 0.4 },
          filter: { duration: 0.3 },
        },
      },
      exit: {
        opacity: 0,
        filter: "blur(10px)",
        y: -20,
        transition: {
          y: { duration: 0.3 },
          opacity: { duration: 0.4 },
          filter: { duration: 0.3 },
        },
      },
    },
  },
  slideUp: {
    container: defaultContainerVariants,
    item: {
      hidden: { y: 20, opacity: 0 },
      show: {
        y: 0,
        opacity: 1,
        transition: { duration: 0.3 },
      },
      exit: {
        y: -20,
        opacity: 0,
        transition: { duration: 0.3 },
      },
    },
  },
  slideDown: {
    container: defaultContainerVariants,
    item: {
      hidden: { y: -20, opacity: 0 },
      show: {
        y: 0,
        opacity: 1,
        transition: { duration: 0.3 },
      },
      exit: {
        y: 20,
        opacity: 0,
        transition: { duration: 0.3 },
      },
    },
  },
  slideLeft: {
    container: defaultContainerVariants,
    item: {
      hidden: { x: 20, opacity: 0 },
      show: {
        x: 0,
        opacity: 1,
        transition: { duration: 0.3 },
      },
      exit: {
        x: -20,
        opacity: 0,
        transition: { duration: 0.3 },
      },
    },
  },
  slideRight: {
    container: defaultContainerVariants,
    item: {
      hidden: { x: -20, opacity: 0 },
      show: {
        x: 0,
        opacity: 1,
        transition: { duration: 0.3 },
      },
      exit: {
        x: 20,
        opacity: 0,
        transition: { duration: 0.3 },
      },
    },
  },
  scaleUp: {
    container: defaultContainerVariants,
    item: {
      hidden: { scale: 0.5, opacity: 0 },
      show: {
        scale: 1,
        opacity: 1,
        transition: {
          duration: 0.3,
          scale: { type: "spring", damping: 15, stiffness: 300 },
        },
      },
      exit: {
        scale: 0.5,
        opacity: 0,
        transition: { duration: 0.3 },
      },
    },
  },
  scaleDown: {
    container: defaultContainerVariants,
    item: {
      hidden: { scale: 1.5, opacity: 0 },
      show: {
        scale: 1,
        opacity: 1,
        transition: {
          duration: 0.3,
          scale: { type: "spring", damping: 15, stiffness: 300 },
        },
      },
      exit: {
        scale: 1.5,
        opacity: 0,
        transition: { duration: 0.3 },
      },
    },
  },
};

const motionElementMap: Partial<Record<TextTag, React.ElementType>> = {
  blockquote: motion.blockquote,
  div: motion.div,
  h1: motion.h1,
  h2: motion.h2,
  h3: motion.h3,
  h4: motion.h4,
  h5: motion.h5,
  h6: motion.h6,
  label: motion.label,
  p: motion.p,
  span: motion.span,
};

/**
 * Drop-in typography effect animating words, characters, lines, or whole text blocks
 * with staggered motion presets. Honors `prefers-reduced-motion` with static rendering.
 */
export function TextAnimate({
  children,
  delay = 0,
  duration = 0.3,
  variants,
  className,
  segmentClassName,
  as = "p",
  asChild = false,
  variant = "paragraph",
  family,
  color,
  startOnView = true,
  once = false,
  by = "word",
  animation = "fadeIn",
  accessible = true,
  ref,
  ...props
}: TextAnimateProps) {
  const prefersReducedMotion = useReducedMotion();

  if (asChild) {
    return (
      <Typography
        asChild
        variant={variant}
        family={family}
        color={color}
        data-effect="text-animate"
        className={cn("whitespace-pre-wrap", className)}
        ref={ref as React.Ref<never>}
        {...(props as Record<string, unknown>)}
      >
        {children}
      </Typography>
    );
  }

  const textContent =
    typeof children === "string" || typeof children === "number"
      ? String(children)
      : "";

  if (prefersReducedMotion) {
    return (
      <Typography
        as={as}
        variant={variant}
        family={family}
        color={color}
        data-effect="text-animate"
        className={cn("whitespace-pre-wrap", className)}
        ref={ref as React.Ref<never>}
      >
        {children}
      </Typography>
    );
  }

  const MotionComponent = motionElementMap[as] ?? motion.span;

  let segments: string[] = [];
  switch (by) {
    case "word":
      segments = textContent.split(/(\s+)/);
      break;
    case "character":
      segments = textContent.split("");
      break;
    case "line":
      segments = textContent.split("\n");
      break;
    case "text":
    default:
      segments = [textContent];
      break;
  }

  const segmentCount = Math.max(1, segments.length);

  const finalVariants = variants
    ? {
        container: {
          hidden: { opacity: 0 },
          show: {
            opacity: 1,
            transition: {
              opacity: { duration: 0.01, delay },
              delayChildren: delay,
              staggerChildren: duration / segmentCount,
            },
          },
          exit: {
            opacity: 0,
            transition: {
              staggerChildren: duration / segmentCount,
              staggerDirection: -1,
            },
          },
        },
        item: variants,
      }
    : {
        container: {
          ...defaultItemAnimationVariants[animation].container,
          show: {
            ...defaultItemAnimationVariants[animation].container.show,
            transition: {
              delayChildren: delay,
              staggerChildren: duration / segmentCount,
            },
          },
          exit: {
            ...defaultItemAnimationVariants[animation].container.exit,
            transition: {
              staggerChildren: duration / segmentCount,
              staggerDirection: -1,
            },
          },
        },
        item: defaultItemAnimationVariants[animation].item,
      };

  const motionProps: Record<string, unknown> = {
    variants: finalVariants.container,
    initial: "hidden",
    exit: "exit",
    viewport: { once },
    ...props,
  };

  if (startOnView) {
    motionProps.whileInView = "show";
  } else {
    motionProps.animate = "show";
  }

  if (accessible && textContent) {
    motionProps["aria-label"] = textContent;
  }

  return (
    <AnimatePresence mode="popLayout">
      <Typography
        asChild
        variant={variant}
        family={family}
        color={color}
        data-effect="text-animate"
        className={cn("whitespace-pre-wrap", className)}
      >
        <MotionComponent ref={ref} {...motionProps}>
          {accessible && textContent && (
            <Typography as="span" className="sr-only">
              {textContent}
            </Typography>
          )}
          {segments.map((segment, i) => (
            <motion.span
              key={`${by}-${segment}-${i}`}
              variants={finalVariants.item}
              custom={i * staggerTimings[by]}
              className={cn(
                by === "line" ? "block" : "inline-block whitespace-pre",
                segmentClassName,
              )}
              {...(accessible ? { "aria-hidden": true } : {})}
            >
              {segment}
            </motion.span>
          ))}
        </MotionComponent>
      </Typography>
    </AnimatePresence>
  );
}

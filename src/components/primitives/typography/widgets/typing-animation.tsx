"use client";

import type * as React from "react";
import {
  motion,
  type MotionProps,
  useInView,
  useReducedMotion,
} from "motion/react";
import { useEffect, useMemo, useRef, useState } from "react";

import {
  type TextTag,
  Typography,
  type TypographyOwnProps,
} from "../typography";
import { cn } from "#lib/cn";

export interface TypingAnimationProps
  extends TypographyOwnProps, Omit<MotionProps, "children"> {
  /**
   * Optional forwarded ref to the root element.
   */
  ref?: React.Ref<HTMLElement> | undefined;
  /**
   * Static text or initial string to type.
   */
  children?: string | undefined;
  /**
   * Multiple words to rotate through in a typewriter loop.
   */
  words?: string[] | undefined;
  className?: string | undefined;
  /**
   * Additional classes for the cursor element.
   */
  cursorClassName?: string | undefined;
  /**
   * Milliseconds between character insertions (fallback to `typeSpeed`).
   * @defaultValue 100
   */
  duration?: number | undefined;
  /**
   * Typing speed in milliseconds per character.
   */
  typeSpeed?: number | undefined;
  /**
   * Deletion speed in milliseconds per character.
   */
  deleteSpeed?: number | undefined;
  /**
   * Initial delay before typing starts in milliseconds.
   * @defaultValue 0
   */
  delay?: number | undefined;
  /**
   * Delay before deleting typed word in milliseconds.
   * @defaultValue 1000
   */
  pauseDelay?: number | undefined;
  /**
   * Whether to loop infinitely across words.
   * @defaultValue false
   */
  loop?: boolean | undefined;
  /**
   * Whether to start animation only after entering the viewport.
   * @defaultValue true
   */
  startOnView?: boolean | undefined;
  /**
   * Whether to display the typewriter cursor.
   * @defaultValue true
   */
  showCursor?: boolean | undefined;
  /**
   * Whether the cursor blinks.
   * @defaultValue true
   */
  blinkCursor?: boolean | undefined;
  /**
   * Visual style of the cursor.
   * @defaultValue "line"
   */
  cursorStyle?: "line" | "block" | "underscore" | undefined;
}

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

function assignRef<T>(ref: React.Ref<T> | undefined, value: T | null) {
  if (typeof ref === "function") {
    ref(value);
  } else if (ref) {
    ref.current = value;
  }
}

/**
 * Stateful typewriter sequencer widget with optional word looping, blinking
 * cursor, and automatic timer cleanup on unmount. Honors `prefers-reduced-motion`.
 */
export function TypingAnimation({
  children,
  words,
  className,
  cursorClassName,
  duration = 100,
  typeSpeed,
  deleteSpeed,
  delay = 0,
  pauseDelay = 1000,
  loop = false,
  as = "span",
  variant = "paragraph",
  family,
  color,
  startOnView = true,
  showCursor = true,
  blinkCursor = true,
  cursorStyle = "line",
  ref,
  ...props
}: TypingAnimationProps) {
  const prefersReducedMotion = useReducedMotion();
  const MotionComponent = motionElementMap[as] ?? motion.span;

  const wordsToAnimate = useMemo(
    () => words ?? (children ? [children] : []),
    [words, children],
  );
  const hasMultipleWords = wordsToAnimate.length > 1;
  const firstWord = wordsToAnimate[0] ?? "";

  const [displayedText, setDisplayedText] = useState<string>(
    prefersReducedMotion ? firstWord : "",
  );
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [currentCharIndex, setCurrentCharIndex] = useState(0);
  const [phase, setPhase] = useState<"typing" | "pause" | "deleting">("typing");
  const elementRef = useRef<HTMLElement | null>(null);
  const isInView = useInView(elementRef, {
    amount: 0.3,
    once: true,
  });

  const typingSpeed = typeSpeed ?? duration;
  const deletingSpeed = deleteSpeed ?? typingSpeed / 2;

  const shouldStart = startOnView ? isInView : true;
  const animationSourceKey = useMemo(
    () => (words ? words.join("\u0000") : (children ?? "")),
    [words, children],
  );

  const [prevSourceKey, setPrevSourceKey] = useState(animationSourceKey);
  if (animationSourceKey !== prevSourceKey) {
    setPrevSourceKey(animationSourceKey);
    setDisplayedText(prefersReducedMotion ? firstWord : "");
    setCurrentWordIndex(0);
    setCurrentCharIndex(
      prefersReducedMotion ? Array.from(firstWord).length : 0,
    );
    setPhase("typing");
  }

  useEffect(() => {
    if (prefersReducedMotion) {
      return;
    }
    let timeout: ReturnType<typeof setTimeout> | null = null;

    if (shouldStart && wordsToAnimate.length > 0) {
      const timeoutDelay =
        delay > 0 && displayedText === ""
          ? delay
          : phase === "typing"
            ? typingSpeed
            : phase === "deleting"
              ? deletingSpeed
              : pauseDelay;

      timeout = setTimeout(() => {
        const currentWord = wordsToAnimate[currentWordIndex] || "";
        const graphemes = Array.from(currentWord);

        switch (phase) {
          case "typing":
            if (currentCharIndex < graphemes.length) {
              setDisplayedText(
                graphemes.slice(0, currentCharIndex + 1).join(""),
              );
              setCurrentCharIndex(currentCharIndex + 1);
            } else if (hasMultipleWords || loop) {
              const isLastWord = currentWordIndex === wordsToAnimate.length - 1;
              if (!isLastWord || loop) {
                setPhase("pause");
              }
            }
            break;

          case "pause":
            setPhase("deleting");
            break;

          case "deleting":
            if (currentCharIndex > 0) {
              setDisplayedText(
                graphemes.slice(0, currentCharIndex - 1).join(""),
              );
              setCurrentCharIndex(currentCharIndex - 1);
            } else {
              const nextIndex = (currentWordIndex + 1) % wordsToAnimate.length;
              setCurrentWordIndex(nextIndex);
              setPhase("typing");
            }
            break;
        }
      }, timeoutDelay);
    }

    return () => {
      if (timeout !== null) {
        clearTimeout(timeout);
      }
    };
  }, [
    prefersReducedMotion,
    shouldStart,
    phase,
    currentCharIndex,
    currentWordIndex,
    displayedText,
    wordsToAnimate,
    hasMultipleWords,
    loop,
    typingSpeed,
    deletingSpeed,
    pauseDelay,
    delay,
  ]);

  const currentWordGraphemes = Array.from(
    wordsToAnimate[currentWordIndex] || "",
  );
  const isComplete =
    !loop &&
    currentWordIndex === wordsToAnimate.length - 1 &&
    currentCharIndex >= currentWordGraphemes.length &&
    phase !== "deleting";

  const shouldShowCursor =
    !prefersReducedMotion &&
    showCursor &&
    !isComplete &&
    (hasMultipleWords ||
      loop ||
      currentCharIndex < currentWordGraphemes.length);

  const getCursorChar = () => {
    switch (cursorStyle) {
      case "block":
        return "▌";
      case "underscore":
        return "_";
      case "line":
      default:
        return "|";
    }
  };

  return (
    <Typography
      asChild
      variant={variant}
      family={family}
      color={color}
      data-slot="typing-animation"
      className={cn(as === "span" && "inline-block", className)}
    >
      <MotionComponent
        ref={(node: HTMLElement | null) => {
          elementRef.current = node;
          assignRef(ref, node);
        }}
        {...props}
      >
        {prefersReducedMotion ? firstWord : displayedText}
        {shouldShowCursor && (
          <Typography<"span">
            as="span"
            color="inherit"
            aria-hidden="true"
            className={cn(
              "text-primary ml-0.5 inline-block select-none",
              blinkCursor && "zen-animate-blink-cursor",
              cursorClassName,
            )}
          >
            {getCursorChar()}
          </Typography>
        )}
      </MotionComponent>
    </Typography>
  );
}

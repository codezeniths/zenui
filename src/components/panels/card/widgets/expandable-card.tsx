"use client";

import type * as React from "react";
import {
  AnimatePresence,
  type HTMLMotionProps,
  motion,
  type Transition,
} from "motion/react";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";

import { Button, type ButtonProps } from "#components/primitives/button";
import {
  Card,
  CardContent,
  type CardContentProps,
  CardFooter,
  type CardFooterProps,
  CardHeader,
  type CardHeaderProps,
  type CardProps,
} from "../card";
import { cn } from "#lib/cn";

import { useReducedMotion } from "../effects/_shared/use-reduced-motion";

export interface ExpandableContextType {
  isExpanded: boolean;
  toggleExpand: () => void;
  collapse: () => void;
  expandDirection: "vertical" | "horizontal" | "both";
  transitionDuration: number;
}

const ExpandableContext = createContext<ExpandableContextType>({
  isExpanded: false,
  toggleExpand: () => {},
  collapse: () => {},
  expandDirection: "vertical",
  transitionDuration: 0.35,
});

export function useExpandable(): ExpandableContextType {
  return useContext(ExpandableContext);
}

export interface ExpandableProps extends Omit<
  React.ComponentProps<"div">,
  "children"
> {
  children:
    React.ReactNode | ((props: { isExpanded: boolean }) => React.ReactNode);
  expanded?: boolean | undefined;
  defaultExpanded?: boolean | undefined;
  onToggle?: (() => void) | undefined;
  onExpandedChange?: ((expanded: boolean) => void) | undefined;
  transitionDuration?: number | undefined;
  expandDirection?: "vertical" | "horizontal" | "both" | undefined;
  onExpandStart?: (() => void) | undefined;
  onExpandEnd?: (() => void) | undefined;
  onCollapseStart?: (() => void) | undefined;
  onCollapseEnd?: (() => void) | undefined;
}

/**
 * Expandable — Root context and state coordinator for expandable cards.
 */
export function Expandable({
  children,
  expanded: controlledExpanded,
  defaultExpanded = false,
  onToggle,
  onExpandedChange,
  transitionDuration = 0.35,
  expandDirection = "vertical",
  onExpandStart,
  onExpandEnd,
  onCollapseStart,
  onCollapseEnd,
  className,
  ...props
}: ExpandableProps) {
  const [internalExpanded, setInternalExpanded] = useState(defaultExpanded);
  const isControlled = controlledExpanded !== undefined;
  const isExpanded = isControlled ? controlledExpanded : internalExpanded;

  const setExpanded = useCallback(
    (next: boolean) => {
      if (!isControlled) {
        setInternalExpanded(next);
      }
      onExpandedChange?.(next);
      if (next !== isExpanded) {
        onToggle?.();
      }
    },
    [isControlled, isExpanded, onExpandedChange, onToggle],
  );

  const toggleExpand = useCallback(() => {
    setExpanded(!isExpanded);
  }, [isExpanded, setExpanded]);

  const collapse = useCallback(() => {
    setExpanded(false);
  }, [setExpanded]);

  useEffect(() => {
    if (isExpanded) {
      onExpandStart?.();
      onExpandEnd?.();
    } else {
      onCollapseStart?.();
      onCollapseEnd?.();
    }
  }, [isExpanded, onExpandStart, onExpandEnd, onCollapseStart, onCollapseEnd]);

  return (
    <ExpandableContext.Provider
      value={{
        isExpanded,
        toggleExpand,
        collapse,
        expandDirection,
        transitionDuration,
      }}
    >
      <div
        data-slot="expandable"
        data-state={isExpanded ? "expanded" : "collapsed"}
        className={cn("relative transition-all", className)}
        {...props}
      >
        {typeof children === "function" ? children({ isExpanded }) : children}
      </div>
    </ExpandableContext.Provider>
  );
}

export type ExpandableCardProps = CardProps;

/**
 * ExpandableCard — Card enhanced with motion layout transitions.
 */
export function ExpandableCard({
  children,
  className,
  variant = "default",
  size = "default",
  radius = "default",
  ...props
}: ExpandableCardProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      layout={!prefersReducedMotion}
      transition={
        prefersReducedMotion
          ? { duration: 0 }
          : {
              type: "spring",
              stiffness: 260,
              damping: 28,
            }
      }
      style={{ borderRadius: "inherit" }}
    >
      <Card
        data-slot="expandable-card"
        variant={variant}
        size={size}
        radius={radius}
        className={cn("relative overflow-hidden transition-colors", className)}
        {...props}
      >
        <div
          className="z-raised relative flex size-full flex-col"
          style={{ gap: "inherit" }}
        >
          {children}
        </div>
      </Card>
    </motion.div>
  );
}

export type ExpandableTriggerProps = ButtonProps;

/**
 * ExpandableTrigger — Interactive button that toggles card expansion.
 */
export function ExpandableTrigger({
  children,
  className,
  onClick,
  variant = "ghost",
  ...props
}: ExpandableTriggerProps) {
  const { toggleExpand, isExpanded } = useExpandable();

  return (
    <Button
      type="button"
      variant={variant}
      aria-expanded={isExpanded}
      onClick={(event) => {
        onClick?.(event);
        toggleExpand();
      }}
      className={cn("cursor-pointer select-none", className)}
      {...props}
    >
      {children}
    </Button>
  );
}

export interface ExpandableContentProps extends HTMLMotionProps<"div"> {
  children: React.ReactNode;
  preset?: "fade" | "slide-down" | "slide-up" | undefined;
}

/**
 * ExpandableContent — Animated tray revealed when expanded.
 */
export function ExpandableContent({
  children,
  className,
  preset = "slide-down",
  style,
  ...props
}: ExpandableContentProps) {
  const { isExpanded, transitionDuration } = useExpandable();
  const prefersReducedMotion = useReducedMotion();

  const transition: Transition = prefersReducedMotion
    ? { duration: 0 }
    : {
        duration: transitionDuration,
        ease: [0.16, 1, 0.3, 1],
      };

  const initialY =
    prefersReducedMotion || preset === "fade"
      ? 0
      : preset === "slide-down"
        ? -12
        : 12;

  return (
    <AnimatePresence initial={false}>
      {isExpanded && (
        <motion.div
          data-slot="expandable-content"
          initial={{ opacity: 0, height: 0, y: initialY }}
          animate={{ opacity: 1, height: "auto", y: 0 }}
          exit={{ opacity: 0, height: 0, y: initialY }}
          transition={transition}
          className={cn("overflow-hidden", className)}
          {...(style !== undefined ? { style } : {})}
          {...props}
        >
          {children}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function ExpandableCardHeader(props: CardHeaderProps) {
  return <CardHeader {...props} />;
}

export function ExpandableCardContent(props: CardContentProps) {
  return <CardContent {...props} />;
}

export function ExpandableCardFooter(props: CardFooterProps) {
  return <CardFooter {...props} />;
}

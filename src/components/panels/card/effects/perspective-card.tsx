"use client";

import type * as React from "react";
import { createContext, useContext, useEffect, useRef, useState } from "react";
import { Slot } from "@radix-ui/react-slot";

import {
  type CardRadius,
  type CardSize,
  type CardVariant,
  cardVariants,
} from "../card.variants";
import { cn } from "#lib/cn";
import { Typography } from "#components/primitives/typography";

import { useReducedMotion } from "./_shared/use-reduced-motion";

export type MouseEnterContextType = [
  boolean,
  React.Dispatch<React.SetStateAction<boolean>>,
] & {
  isMouseEntered: boolean;
  setIsMouseEntered: React.Dispatch<React.SetStateAction<boolean>>;
};

const MouseEnterContext = createContext<MouseEnterContextType | undefined>(
  undefined,
);

/**
 * Provides hover state inside a `CardContainer` / `PerspectiveCard`.
 */
export function useMouseEnter(): MouseEnterContextType {
  const context = useContext(MouseEnterContext);
  if (context === undefined) {
    throw new Error("useMouseEnter must be used within a MouseEnterProvider");
  }
  return context;
}

export interface CardContainerProps extends React.ComponentProps<"div"> {
  asChild?: boolean | undefined;
  children?: React.ReactNode;
  className?: string | undefined;
  containerClassName?: string | undefined;
}

/**
 * CardContainer — Outer 3D perspective stage with direct DOM transforms on pointer move.
 */
export function CardContainer({
  asChild = false,
  children,
  className,
  containerClassName,
  style,
  ref,
  ...props
}: CardContainerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isMouseEntered, setIsMouseEntered] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || !containerRef.current) return;
    const { left, top, width, height } =
      containerRef.current.getBoundingClientRect();
    const x = (event.clientX - left - width / 2) / 25;
    const y = (event.clientY - top - height / 2) / 25;
    containerRef.current.style.transform = `rotateY(${x}deg) rotateX(${y}deg)`;
  };

  const handleMouseEnter = () => {
    setIsMouseEntered(true);
  };

  const handleMouseLeave = () => {
    if (!containerRef.current) return;
    setIsMouseEntered(false);
    containerRef.current.style.transform = "rotateY(0deg) rotateX(0deg)";
  };

  const contextValue = [
    isMouseEntered,
    setIsMouseEntered,
  ] as MouseEnterContextType;
  contextValue.isMouseEntered = isMouseEntered;
  contextValue.setIsMouseEntered = setIsMouseEntered;

  if (asChild) {
    return (
      <MouseEnterContext.Provider value={contextValue}>
        <Slot
          ref={ref}
          data-slot="card"
          data-effect="perspective-card"
          className={cn(
            "flex items-center justify-center",
            containerClassName,
            className,
          )}
          style={{ perspective: "1000px", ...style }}
          {...props}
        >
          {children}
        </Slot>
      </MouseEnterContext.Provider>
    );
  }

  return (
    <MouseEnterContext.Provider value={contextValue}>
      <div
        ref={ref}
        data-slot="card"
        data-effect="perspective-card"
        className={cn(
          "zen-card-perspective-1000 flex items-center justify-center py-6",
          containerClassName,
        )}
        style={style}
        {...props}
      >
        <div
          ref={containerRef}
          onMouseEnter={handleMouseEnter}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          className={cn(
            "zen-card-preserve-3d relative flex cursor-pointer items-center justify-center transition-transform duration-200 ease-linear motion-reduce:transition-none",
            className,
          )}
        >
          {children}
        </div>
      </div>
    </MouseEnterContext.Provider>
  );
}

export interface CardBodyProps extends React.ComponentProps<"div"> {
  children?: React.ReactNode;
  className?: string | undefined;
  variant?: CardVariant | undefined;
  size?: CardSize | undefined;
  radius?: CardRadius | undefined;
}

/**
 * CardBody — Preserves 3D spatial context while inheriting card surface variants.
 */
export function CardBody({
  children,
  className,
  variant = "default",
  size = "default",
  radius = "default",
  style,
  ...props
}: CardBodyProps) {
  return (
    <div
      className={cn(
        cardVariants({ variant, size, radius }),
        "zen-card-preserve-3d-tree isolation-auto overflow-visible",
        className,
      )}
      style={{
        isolation: "auto",
        ...style,
      }}
      {...props}
    >
      {children}
    </div>
  );
}

export type CardItemProps = Omit<React.AllHTMLAttributes<HTMLElement>, "as"> & {
  as?: React.ElementType | undefined;
  asChild?: boolean | undefined;
  children?: React.ReactNode;
  className?: string | undefined;
  translateX?: number | string | undefined;
  translateY?: number | string | undefined;
  translateZ?: number | string | undefined;
  rotateX?: number | string | undefined;
  rotateY?: number | string | undefined;
  rotateZ?: number | string | undefined;
};

/**
 * CardItem — Individual element floating in 3D space on parent container hover.
 */
export function CardItem({
  as: Component = "div",
  asChild = false,
  children,
  className,
  translateX = 0,
  translateY = 0,
  translateZ = 0,
  rotateX = 0,
  rotateY = 0,
  rotateZ = 0,
  style,
  ...rest
}: CardItemProps) {
  const itemRef = useRef<HTMLDivElement>(null);
  const [isMouseEntered] = useMouseEnter();
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!itemRef.current) return;
    if (isMouseEntered && !prefersReducedMotion) {
      itemRef.current.style.transform = `translateX(${translateX}px) translateY(${translateY}px) translateZ(${translateZ}px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) rotateZ(${rotateZ}deg)`;
    } else {
      itemRef.current.style.transform =
        "translateX(0px) translateY(0px) translateZ(0px) rotateX(0deg) rotateY(0deg) rotateZ(0deg)";
    }
  }, [
    isMouseEntered,
    prefersReducedMotion,
    translateX,
    translateY,
    translateZ,
    rotateX,
    rotateY,
    rotateZ,
  ]);

  const Comp = asChild ? Slot : Component;

  return (
    <Comp
      ref={itemRef}
      className={cn(
        "zen-card-preserve-3d w-fit transition-transform duration-200 ease-linear motion-reduce:transition-none",
        className,
      )}
      style={style}
      {...rest}
    >
      {children}
    </Comp>
  );
}

export type PerspectiveCardHeaderProps = CardItemProps;

export function PerspectiveCardHeader({
  translateZ = 30,
  className,
  children,
  ...props
}: PerspectiveCardHeaderProps) {
  return (
    <CardItem
      translateZ={translateZ}
      className={cn("flex w-full flex-col gap-1.5 px-5", className)}
      {...props}
    >
      {children}
    </CardItem>
  );
}

export interface PerspectiveCardTitleProps extends CardItemProps {
  as?: "h1" | "h2" | "h3" | "h4" | "h5" | "h6" | "div" | "span" | undefined;
}

export function PerspectiveCardTitle({
  as = "h3",
  translateZ = 50,
  className,
  children,
  ...props
}: PerspectiveCardTitleProps) {
  return (
    <CardItem translateZ={translateZ} asChild {...props}>
      <Typography
        as={as}
        variant="unstyled"
        className={cn(
          "text-card-foreground font-sans text-base leading-snug font-semibold tracking-tight select-none",
          className,
        )}
      >
        {children}
      </Typography>
    </CardItem>
  );
}

export interface PerspectiveCardDescriptionProps extends CardItemProps {
  as?: "p" | "span" | "div" | undefined;
}

export function PerspectiveCardDescription({
  as = "p",
  translateZ = 60,
  className,
  children,
  ...props
}: PerspectiveCardDescriptionProps) {
  return (
    <CardItem translateZ={translateZ} asChild {...props}>
      <Typography
        as={as}
        variant="unstyled"
        className={cn(
          "text-card-foreground-muted font-sans text-sm leading-relaxed",
          className,
        )}
      >
        {children}
      </Typography>
    </CardItem>
  );
}

export type PerspectiveCardContentProps = CardItemProps;

export function PerspectiveCardContent({
  translateZ = 40,
  className,
  children,
  ...props
}: PerspectiveCardContentProps) {
  return (
    <CardItem
      translateZ={translateZ}
      className={cn("w-full flex-1 px-5", className)}
      {...props}
    >
      {children}
    </CardItem>
  );
}

export type PerspectiveCardFooterProps = CardItemProps;

export function PerspectiveCardFooter({
  translateZ = 25,
  className,
  children,
  ...props
}: PerspectiveCardFooterProps) {
  return (
    <CardItem
      translateZ={translateZ}
      className={cn(
        "border-line mt-auto flex w-full items-center justify-between border-t p-5",
        className,
      )}
      style={{
        borderBottomLeftRadius: "inherit",
        borderBottomRightRadius: "inherit",
      }}
      {...props}
    >
      {children}
    </CardItem>
  );
}

export type PerspectiveCardActionProps = CardItemProps;

export function PerspectiveCardAction({
  translateZ = 45,
  className,
  children,
  ...props
}: PerspectiveCardActionProps) {
  return (
    <CardItem
      translateZ={translateZ}
      className={cn("inline-flex items-center gap-2", className)}
      {...props}
    >
      {children}
    </CardItem>
  );
}

export const PerspectiveCard = CardContainer;
export type PerspectiveCardProps = CardContainerProps;

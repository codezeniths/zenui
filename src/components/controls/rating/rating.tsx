"use client";

import {
  type ComponentType,
  createContext,
  createElement,
  type KeyboardEvent,
  type MouseEvent,
  type PointerEvent,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";
import { type LucideIcon, Star } from "lucide-react";

import { Button } from "#components/primitives/button";
import { cn } from "#lib/cn";
import { Typography } from "#components/primitives/typography";

import type {
  RatingColor,
  RatingItemProps,
  RatingLabelProps,
  RatingPrecision,
  RatingProps,
  RatingSize,
  RatingValueProps,
  RatingVariant,
} from "./types";
import {
  ratingItemVariants,
  ratingVariantColorClasses,
  ratingVariants,
} from "./rating.variants";

interface RatingContextValue {
  value: number;
  displayValue: number;
  max: number;
  precision: RatingPrecision;
  size: RatingSize;
  color: RatingColor;
  variant: RatingVariant;
  readOnly: boolean;
  disabled: boolean;
  icon?: LucideIcon | ComponentType<{ className?: string }> | undefined;
  emptyIcon?: LucideIcon | ComponentType<{ className?: string }> | undefined;
  setValue: (val: number) => void;
  setHoverValue: (val: number | null) => void;
  onHover?: ((val: number | null) => void) | undefined;
  onChange?: ((val: number) => void) | undefined;
}

const RatingContext = createContext<RatingContextValue | null>(null);

export function useRatingContext() {
  return useContext(RatingContext);
}

export function RatingItem({
  index,
  value,
  max = 5,
  filled,
  half,
  size,
  color,
  variant = "solid",
  readOnly,
  disabled,
  icon: customIcon,
  emptyIcon: customEmptyIcon,
  onClick,
  onPointerMove,
  className,
}: RatingItemProps) {
  const Icon = customIcon ?? Star;
  const EmptyIcon = customEmptyIcon ?? Icon;
  const variantMap =
    ratingVariantColorClasses[variant] ?? ratingVariantColorClasses.solid;
  const colorConfig = variantMap[color] ?? variantMap.amber;

  return (
    <Button
      variant="unstyled"
      size="unstyled"
      type="button"
      role="radio"
      aria-checked={filled || half}
      aria-label={`${value} of ${max} stars`}
      disabled={disabled || readOnly}
      onClick={(e) => onClick?.(e, value)}
      onPointerMove={(e) => onPointerMove?.(e, index)}
      className={cn(
        ratingItemVariants({
          size,
          interactive: !readOnly && !disabled,
        }),
        className,
      )}
    >
      {createElement(EmptyIcon, {
        className: cn(
          "size-full transition-colors duration-150",
          colorConfig.empty,
        ),
      })}

      {(filled || half) && (
        <div
          className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden"
          style={
            half
              ? {
                  clipPath: "inset(0 50% 0 0)",
                  WebkitClipPath: "inset(0 50% 0 0)",
                }
              : undefined
          }
        >
          {createElement(Icon, {
            className: cn(
              "size-full transition-colors duration-150",
              colorConfig.filled,
            ),
          })}
        </div>
      )}
    </Button>
  );
}

export function RatingItems({ className }: { className?: string }) {
  const ctx = useRatingContext();
  if (!ctx) return null;

  const {
    value,
    displayValue,
    max,
    precision,
    size,
    color,
    variant,
    readOnly,
    disabled,
    icon,
    emptyIcon,
    setValue,
    setHoverValue,
    onHover,
    onChange,
  } = ctx;

  const handlePointerMove = (
    e: PointerEvent<HTMLButtonElement>,
    itemIndex: number,
  ) => {
    if (readOnly || disabled) return;
    if (precision === 0.5) {
      const rect = e.currentTarget.getBoundingClientRect();
      const isHalf = e.clientX - rect.left < rect.width / 2;
      const hoveredVal = isHalf ? itemIndex - 0.5 : itemIndex;
      setHoverValue(hoveredVal);
      onHover?.(hoveredVal);
    } else {
      setHoverValue(itemIndex);
      onHover?.(itemIndex);
    }
  };

  const handleClick = (e: MouseEvent<HTMLButtonElement>, itemIndex: number) => {
    if (readOnly || disabled) return;
    let clickedVal = itemIndex;
    if (precision === 0.5) {
      const rect = e.currentTarget.getBoundingClientRect();
      clickedVal =
        e.clientX - rect.left < rect.width / 2 ? itemIndex - 0.5 : itemIndex;
    }
    const newVal = value === clickedVal ? 0 : clickedVal;
    setValue(newVal);
    onChange?.(newVal);
  };

  return (
    <div
      data-slot="rating-items"
      className={cn(
        "inline-flex items-center",
        ratingVariants({ size }),
        className,
      )}
    >
      {Array.from({ length: max }, (_, i) => {
        const itemIndex = i + 1;
        const isFilled = displayValue >= itemIndex;
        const isHalf =
          !isFilled &&
          displayValue >= itemIndex - 0.5 &&
          displayValue < itemIndex;

        return (
          <RatingItem
            key={itemIndex}
            index={itemIndex}
            value={itemIndex}
            max={max}
            filled={isFilled}
            half={isHalf}
            size={size}
            color={color}
            variant={variant}
            readOnly={readOnly}
            disabled={disabled}
            icon={icon}
            emptyIcon={emptyIcon}
            onClick={handleClick}
            onPointerMove={handlePointerMove}
          />
        );
      })}
    </div>
  );
}

export function RatingValue({
  value: propValue,
  max: propMax,
  showMax = true,
  className,
  children,
}: RatingValueProps) {
  const ctx = useRatingContext();
  const val = propValue ?? ctx?.value ?? 0;
  const total = propMax ?? ctx?.max ?? 5;

  return (
    <Typography
      variant="subtext"
      className={cn(
        "text-foreground font-mono font-medium select-none",
        className,
      )}
    >
      {children ?? (
        <>
          {val.toFixed(val % 1 !== 0 ? 1 : 0)}
          {showMax && (
            <Typography<"span">
              as="span"
              className="text-foreground-subtle ml-1 font-sans"
            >
              / {total}
            </Typography>
          )}
        </>
      )}
    </Typography>
  );
}

export function RatingLabel({
  className,
  children,
  htmlFor,
}: RatingLabelProps) {
  return (
    <Typography
      variant="label"
      className={cn("text-foreground-muted select-none", className)}
      {...(htmlFor ? { id: htmlFor } : {})}
    >
      {children}
    </Typography>
  );
}

export function Rating({
  value: controlledValue,
  defaultValue = 0,
  onChange,
  onHover,
  max = 5,
  precision = 1,
  size = "md",
  color = "amber",
  variant = "solid",
  icon,
  emptyIcon,
  readOnly = false,
  disabled = false,
  name = "Rating",
  className,
  children,
}: RatingProps) {
  const isControlled = controlledValue !== undefined;
  const [internalValue, setInternalValue] = useState(defaultValue);
  const [hoverValue, setHoverValue] = useState<number | null>(null);

  const currentValue = isControlled ? controlledValue : internalValue;
  const displayValue = hoverValue !== null ? hoverValue : currentValue;

  const setValue = useCallback(
    (newVal: number) => {
      if (!isControlled) {
        setInternalValue(newVal);
      }
      onChange?.(newVal);
    },
    [isControlled, onChange],
  );

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (readOnly || disabled) return;

    const step = precision;
    switch (e.key) {
      case "ArrowRight":
      case "ArrowUp":
        e.preventDefault();
        setValue(Math.min(max, currentValue + step));
        break;
      case "ArrowLeft":
      case "ArrowDown":
        e.preventDefault();
        setValue(Math.max(0, currentValue - step));
        break;
      case "Home":
        e.preventDefault();
        setValue(0);
        break;
      case "End":
        e.preventDefault();
        setValue(max);
        break;
    }
  };

  const handlePointerLeave = () => {
    if (readOnly || disabled) return;
    setHoverValue(null);
    onHover?.(null);
  };

  const contextValue = useMemo<RatingContextValue>(
    () => ({
      value: currentValue,
      displayValue,
      max,
      precision,
      size,
      color,
      variant,
      readOnly,
      disabled,
      icon,
      emptyIcon,
      setValue,
      setHoverValue,
      onHover,
      onChange,
    }),
    [
      currentValue,
      displayValue,
      max,
      precision,
      size,
      color,
      variant,
      readOnly,
      disabled,
      icon,
      emptyIcon,
      setValue,
      onHover,
      onChange,
    ],
  );

  return (
    <RatingContext.Provider value={contextValue}>
      <div
        role="radiogroup"
        aria-label={name}
        data-value={currentValue}
        data-max={max}
        data-variant={variant}
        data-color={color}
        tabIndex={disabled || readOnly ? -1 : 0}
        onKeyDown={handleKeyDown}
        onPointerLeave={handlePointerLeave}
        className={cn(
          ratingVariants({ size, disabled, readOnly }),
          "focus-visible:outline-halo rounded-md focus-visible:outline-2 focus-visible:outline-offset-4",
          className,
        )}
      >
        {children ?? <RatingItems />}
      </div>
    </RatingContext.Provider>
  );
}

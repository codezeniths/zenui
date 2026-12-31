"use client";

import * as React from "react";

import {
  AlertCircle,
  AlertTriangle,
  CheckCircle2,
  ChevronRight,
  Info,
  ShieldCheck,
  Sparkles,
  Terminal,
  X,
  Zap,
} from "lucide-react";
import { Slot } from "@radix-ui/react-slot";

import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "#components/panels/collapsible";
import { Button } from "#components/primitives/button";
import { cn } from "#lib/cn";

import type {
  AlertActionProps,
  AlertCloseProps,
  AlertColor,
  AlertContextValue,
  AlertDescriptionProps,
  AlertDetailsProps,
  AlertProgressProps,
  AlertProps,
  AlertTitleProps,
} from "./types";
import { alertVariants, getAlertCloseStyles } from "./alert.variants";

const AlertContext = React.createContext<AlertContextValue | null>(null);

export function useAlertContext(): AlertContextValue | null {
  return React.useContext(AlertContext);
}

export function getDefaultAlertIcon(color: AlertColor): React.ReactNode {
  switch (color) {
    case "success":
    case "emerald":
    case "olive":
      return <CheckCircle2 aria-hidden="true" className="size-5 shrink-0" />;
    case "destructive":
    case "rose":
      return <AlertCircle aria-hidden="true" className="size-5 shrink-0" />;
    case "warning":
    case "amber":
    case "orange":
    case "gold":
      return <AlertTriangle aria-hidden="true" className="size-5 shrink-0" />;
    case "info":
    case "cyan":
    case "teal":
      return <Info aria-hidden="true" className="size-5 shrink-0" />;
    case "violet":
    case "fuchsia":
    case "indigo":
      return <Sparkles aria-hidden="true" className="size-5 shrink-0" />;
    case "primary":
      return <Zap aria-hidden="true" className="size-5 shrink-0" />;
    case "secondary":
      return <ShieldCheck aria-hidden="true" className="size-5 shrink-0" />;
    case "neutral":
    default:
      return <Terminal aria-hidden="true" className="size-5 shrink-0" />;
  }
}

/**
 * Accessible contextual alert banner supporting the full semantic palette,
 * borderless luminous surfaces, auto-dismiss timers, inline/stacked layouts,
 * frosted circular close chips, and surface-matched collapsible details.
 */
export function Alert({
  color = "neutral",
  variant = "tint",
  size = "md",
  layout = "stacked",
  dismissible = false,
  onDismiss,
  duration,
  progress,
  pauseOnHover = true,
  icon = true,
  asChild = false,
  className,
  children,
  onMouseEnter,
  onMouseLeave,
  style,
  ...props
}: AlertProps) {
  const Comp = asChild ? Slot : "div";
  const [isHovered, setIsHovered] = React.useState(false);
  const remainingTimeRef = React.useRef<number | undefined>(duration);
  const startTimeRef = React.useRef<number | null>(null);
  const onDismissRef = React.useRef(onDismiss);
  const hasAutoDismiss = Boolean(duration && onDismiss);

  React.useEffect(() => {
    onDismissRef.current = onDismiss;
  });

  React.useEffect(() => {
    remainingTimeRef.current = duration;
  }, [duration]);

  React.useEffect(() => {
    if (!hasAutoDismiss || !duration) return;

    if (isHovered && pauseOnHover) {
      if (startTimeRef.current !== null) {
        const elapsed = Date.now() - startTimeRef.current;
        remainingTimeRef.current = Math.max(
          0,
          (remainingTimeRef.current ?? duration) - elapsed,
        );
        startTimeRef.current = null;
      }
      return;
    }

    startTimeRef.current = Date.now();
    const timeout = setTimeout(() => {
      startTimeRef.current = null;
      onDismissRef.current?.();
    }, remainingTimeRef.current ?? duration);

    return () => {
      clearTimeout(timeout);
      if (startTimeRef.current !== null) {
        const elapsed = Date.now() - startTimeRef.current;
        remainingTimeRef.current = Math.max(
          0,
          (remainingTimeRef.current ?? duration) - elapsed,
        );
        startTimeRef.current = null;
      }
    };
  }, [duration, hasAutoDismiss, isHovered, pauseOnHover]);

  const handleMouseEnter = (e: React.MouseEvent<HTMLDivElement>) => {
    setIsHovered(true);
    onMouseEnter?.(e);
  };

  const handleMouseLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    setIsHovered(false);
    onMouseLeave?.(e);
  };

  const contextValue: AlertContextValue = React.useMemo(
    () => ({
      color,
      variant,
      size,
      layout,
      dismissible,
      onDismiss,
    }),
    [color, variant, size, layout, dismissible, onDismiss],
  );

  const resolvedIcon =
    icon === true ? (
      <div data-slot="alert-icon" className="shrink-0">
        {getDefaultAlertIcon(color)}
      </div>
    ) : icon ? (
      <div data-slot="alert-icon" className="shrink-0">
        {icon}
      </div>
    ) : null;

  const durationStyle = duration
    ? ({ "--alert-duration": `${duration}ms` } as React.CSSProperties)
    : undefined;

  return (
    <AlertContext.Provider value={contextValue}>
      <Comp
        data-slot="alert"
        data-color={color}
        data-variant={variant}
        data-size={size}
        data-layout={layout}
        role="alert"
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        className={cn(
          alertVariants({ variant, color, size, layout }),
          className,
        )}
        style={{
          ...durationStyle,
          ...style,
        }}
        {...props}
      >
        {layout === "inline" ? (
          <div className="flex min-w-0 flex-1 items-center gap-3">
            {resolvedIcon}
            {children}
          </div>
        ) : (
          <>
            {resolvedIcon}
            {children}
          </>
        )}

        {dismissible ? <AlertClose /> : null}

        {duration !== undefined || progress !== undefined ? (
          <AlertProgress
            color={color}
            duration={duration}
            value={progress}
            isPaused={isHovered && pauseOnHover}
          />
        ) : null}
      </Comp>
    </AlertContext.Provider>
  );
}

export function AlertTitle({
  asChild = false,
  className,
  children,
  ...props
}: AlertTitleProps) {
  const context = useAlertContext();
  const Comp = asChild ? Slot : "div";

  return (
    <Comp
      data-slot="alert-title"
      className={cn(
        "text-label font-sans leading-tight font-semibold",
        context?.layout === "inline"
          ? "inline-flex shrink-0 items-center text-xs sm:text-sm"
          : "col-start-2",
        className,
      )}
      {...props}
    >
      {children}
    </Comp>
  );
}

export function AlertDescription({
  asChild = false,
  className,
  children,
  ...props
}: AlertDescriptionProps) {
  const context = useAlertContext();
  const Comp = asChild ? Slot : "div";

  return (
    <Comp
      data-slot="alert-description"
      className={cn(
        "text-subtext font-sans leading-relaxed text-pretty opacity-90",
        context?.layout === "inline"
          ? "inline truncate text-xs sm:text-sm"
          : "col-start-2",
        className,
      )}
      {...props}
    >
      {children}
    </Comp>
  );
}

export function AlertAction({
  asChild = false,
  className,
  children,
  ...props
}: AlertActionProps) {
  const context = useAlertContext();
  const Comp = asChild ? Slot : "div";

  return (
    <Comp
      data-slot="alert-action"
      className={cn(
        context?.layout === "inline"
          ? "ml-auto flex shrink-0 items-center gap-2"
          : "col-start-2 mt-2.5 flex flex-wrap items-center gap-2.5",
        className,
      )}
      {...props}
    >
      {children}
    </Comp>
  );
}

export function AlertClose({
  asChild = false,
  color: explicitColor,
  className,
  children,
  onClick,
  ...props
}: AlertCloseProps) {
  const context = useAlertContext();
  const color = explicitColor ?? context?.color ?? "neutral";
  const closeStyles = getAlertCloseStyles(color) as React.CSSProperties;
  const placementClass =
    context?.layout === "inline"
      ? "static ml-2 flex size-6 min-h-6 min-w-6 shrink-0 aspect-square items-center justify-center rounded-full p-0"
      : "absolute top-2.5 right-2.5 flex size-6 min-h-6 min-w-6 shrink-0 aspect-square items-center justify-center rounded-full p-0";

  if (asChild) {
    return (
      <Slot
        data-slot="alert-close"
        aria-label="Dismiss alert"
        style={closeStyles}
        onClick={(e) => {
          onClick?.(e as React.MouseEvent<HTMLButtonElement>);
          context?.onDismiss?.();
        }}
        className={cn(
          placementClass,
          "focus-visible:outline-halo cursor-pointer focus-visible:outline-2",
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
      type="button"
      variant="unstyled"
      size="unstyled"
      data-slot="alert-close"
      aria-label="Dismiss alert"
      style={closeStyles}
      onClick={(e) => {
        onClick?.(e);
        context?.onDismiss?.();
      }}
      className={cn(
        placementClass,
        "focus-visible:outline-halo cursor-pointer focus-visible:outline-2",
        className,
      )}
      {...props}
    >
      {children ?? <X aria-hidden="true" className="size-3" />}
    </Button>
  );
}

/**
 * Expandable technical details region composing `Collapsible`.
 */
export function AlertDetails({
  summary = "Show technical details",
  className,
  children,
  ...props
}: AlertDetailsProps) {
  const context = useAlertContext();

  return (
    <Collapsible
      data-slot="alert-details"
      className={cn(
        "mt-2 w-full text-xs",
        context?.layout !== "inline" && "col-start-2",
        className,
      )}
      {...props}
    >
      <CollapsibleTrigger
        data-slot="alert-details-trigger"
        className="group/details flex cursor-pointer items-center gap-1.5 font-medium transition-opacity select-none"
      >
        <ChevronRight
          aria-hidden="true"
          className="size-3.5 transition-transform duration-200 group-data-[state=open]/details:rotate-90"
        />
        {summary}
      </CollapsibleTrigger>
      <CollapsibleContent>
        <div
          data-slot="alert-details-panel"
          className="mt-2 overflow-x-auto rounded-lg border p-3 font-mono text-xs leading-relaxed"
        >
          {children}
        </div>
      </CollapsibleContent>
    </Collapsible>
  );
}

export function AlertProgress({
  color: explicitColor,
  value,
  duration,
  isPaused = false,
  className,
  style,
  ...props
}: AlertProgressProps) {
  const context = useAlertContext();
  const color = explicitColor ?? context?.color ?? "neutral";
  const durationStyle = duration
    ? ({ "--alert-duration": `${duration}ms` } as React.CSSProperties)
    : undefined;

  return (
    <div
      data-slot="alert-progress-bar"
      data-color={color}
      data-paused-on-hover={isPaused ? "true" : "false"}
      className={cn(
        "z-surface pointer-events-none absolute bottom-0 left-0 transition-all",
        duration !== undefined && "alert-progress-animated",
        className,
      )}
      style={{
        width:
          value !== undefined
            ? `${Math.min(100, Math.max(0, value))}%`
            : undefined,
        ...durationStyle,
        ...style,
      }}
      {...props}
    />
  );
}

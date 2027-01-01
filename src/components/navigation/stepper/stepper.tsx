"use client";

import { Check, ChevronRight } from "lucide-react";
import {
  createContext,
  Fragment,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

import { Button } from "#components/primitives/button";
import { cn } from "#lib/cn";

import { Typography } from "#components/primitives/typography";

import type {
  StepConnectorProps,
  StepControlsProps,
  StepDefinition,
  StepDescriptionProps,
  StepIndicatorProps,
  StepPanelProps,
  StepperContextValue,
  StepperMethods,
  StepperNavigationProps,
  StepperProviderProps,
  StepperStepStatus,
  StepProgressProps,
  StepTitleProps,
} from "./types";
import {
  stepConnectorVariants,
  stepIndicatorVariants,
} from "./stepper.variants";

import { Grid } from "#components/layout/grid";

const StepperContext = createContext<StepperContextValue | null>(null);

export function useStepperContext(): StepperContextValue {
  const ctx = useContext(StepperContext);
  if (!ctx) {
    throw new Error(
      "Stepper subcomponents must be used within <StepperProvider />",
    );
  }
  return ctx;
}

export function StepperProvider({
  steps = [],
  initialStep,
  orientation = "horizontal",
  variant = "default",
  size = "md",
  className,
  children,
  onStepClick,
  onStepChange,
}: StepperProviderProps) {
  const [currentId, setCurrentId] = useState<string>(() => {
    if (initialStep && steps.some((s) => s.id === initialStep)) {
      return initialStep;
    }
    return steps[0]?.id ?? "";
  });
  const mountedRef = useRef(true);
  const navTokenRef = useRef(0);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
      navTokenRef.current += 1;
    };
  }, []);

  const currentIndex = Math.max(
    0,
    steps.findIndex((s) => s.id === currentId),
  );
  const { currentStep: activeStep, progress } = useMemo(() => {
    const current = steps[currentIndex] ?? { id: "", title: "" };
    const pct =
      steps.length > 1 ? (currentIndex / (steps.length - 1)) * 100 : 100;
    return { currentStep: current, progress: pct };
  }, [steps, currentIndex]);

  const isFirst = currentIndex === 0;
  const isLast = currentIndex === steps.length - 1;

  const methods: StepperMethods = {
    steps,
    currentStep: activeStep,
    currentIndex,
    isFirst,
    isLast,
    progress,
    statusOf: (id: string): StepperStepStatus => {
      const idx = steps.findIndex((s) => s.id === id);
      if (idx < currentIndex) return "completed";
      if (idx === currentIndex) return "active";
      return "upcoming";
    },
    reset: () => {
      if (steps[0]) {
        navTokenRef.current += 1;
        setCurrentId(steps[0].id);
        onStepChange?.(steps[0]);
      }
    },
    goTo: async (targetId: string) => {
      const target = steps.find((s) => s.id === targetId);
      if (!target) return false;
      const token = ++navTokenRef.current;
      if (onStepClick) {
        const allowed = await onStepClick(target);
        if (
          allowed === false ||
          !mountedRef.current ||
          token !== navTokenRef.current
        ) {
          return false;
        }
      }
      setCurrentId(targetId);
      onStepChange?.(target);
      return true;
    },
    next: async () => {
      if (currentIndex < steps.length - 1) {
        const nextStep = steps[currentIndex + 1];
        if (nextStep) {
          const token = ++navTokenRef.current;
          if (onStepClick) {
            const allowed = await onStepClick(nextStep);
            if (
              allowed === false ||
              !mountedRef.current ||
              token !== navTokenRef.current
            ) {
              return;
            }
          }
          setCurrentId(nextStep.id);
          onStepChange?.(nextStep);
        }
      }
    },
    prev: () => {
      if (currentIndex > 0) {
        const prevStep = steps[currentIndex - 1];
        if (prevStep) {
          navTokenRef.current += 1;
          setCurrentId(prevStep.id);
          onStepChange?.(prevStep);
        }
      }
    },
  };

  return (
    <StepperContext.Provider
      value={{
        steps,
        currentStepId: currentId,
        currentIndex,
        orientation,
        variant,
        size,
        methods,
        onStepClick,
      }}
    >
      <div
        data-slot="stepper"
        data-orientation={orientation}
        className={cn("flex w-full flex-col gap-6", className)}
      >
        {/* eslint-disable-next-line react-hooks/refs -- Async click handlers read mountedRef/navTokenRef after await, never during render. */}
        {typeof children === "function" ? children({ methods }) : children}
      </div>
    </StepperContext.Provider>
  );
}

export function StepperIndicator({
  status = "upcoming",
  variant = "default",
  size = "md",
  index = 1,
  icon,
  className,
  ...props
}: StepIndicatorProps) {
  return (
    <div
      data-slot="stepper-indicator"
      data-status={status}
      className={cn(
        stepIndicatorVariants({ status, size, variant }),
        className,
      )}
      {...props}
    >
      {status === "completed" && variant !== "dots" ? (
        <Check aria-hidden="true" className="size-4" strokeWidth={2.5} />
      ) : icon ? (
        icon
      ) : variant === "dots" ? null : (
        <Typography<"span"> as="span">{index}</Typography>
      )}
    </div>
  );
}

export function StepperConnector({
  orientation = "horizontal",
  filled = false,
  className,
  ...props
}: StepConnectorProps) {
  return (
    <div
      data-slot="stepper-connector"
      className={cn(stepConnectorVariants({ orientation, filled }), className)}
      {...props}
    />
  );
}

export function StepperNavigation({
  className,
  onStepClick,
}: StepperNavigationProps) {
  const { steps, currentIndex, orientation, variant, size, methods } =
    useStepperContext();

  const handleStepClick = async (step: StepDefinition) => {
    if (onStepClick) {
      const allowed = await onStepClick(step);
      if (allowed === false) return;
    }
    void methods.goTo(step.id);
  };

  if (variant === "segmented" && orientation === "horizontal") {
    return (
      <div
        role="navigation"
        aria-label="Progress"
        data-slot="stepper-nav"
        className={cn("flex w-full flex-col gap-2.5", className)}
      >
        <Grid
          cols="none"
          gap="sm"
          style={{
            gridTemplateColumns: `repeat(${Math.max(1, steps.length)}, minmax(0, 1fr))`,
          }}
        >
          {steps.map((step, idx) => {
            const status: StepperStepStatus =
              idx < currentIndex
                ? "completed"
                : idx === currentIndex
                  ? "active"
                  : "upcoming";
            return (
              <Button
                key={step.id}
                variant="unstyled"
                size="unstyled"
                type="button"
                aria-current={status === "active" ? "step" : undefined}
                onClick={() => void handleStepClick(step)}
                className="group focus-visible:outline-halo flex cursor-pointer flex-col gap-1.5 rounded-sm text-left focus-visible:outline-2"
              >
                <div className="bg-inset h-1.5 w-full overflow-hidden rounded-full">
                  <div
                    className={cn(
                      "h-full w-full rounded-full transition-colors duration-300",
                      status === "completed" || status === "active"
                        ? "bg-primary"
                        : "bg-transparent",
                    )}
                  />
                </div>
                <Typography<"span">
                  as="span"
                  className={cn(
                    "truncate font-sans text-xs transition-colors",
                    status === "active"
                      ? "text-foreground-emphasis font-semibold"
                      : status === "completed"
                        ? "text-foreground"
                        : "text-foreground-muted",
                  )}
                >
                  {idx + 1}. {step.title}
                </Typography>
              </Button>
            );
          })}
        </Grid>
      </div>
    );
  }

  if (variant === "inline" && orientation === "horizontal") {
    return (
      <div
        role="navigation"
        aria-label="Progress"
        data-slot="stepper-nav"
        className={cn("flex w-full flex-wrap items-center gap-2", className)}
      >
        {steps.map((step, idx) => {
          const status: StepperStepStatus =
            idx < currentIndex
              ? "completed"
              : idx === currentIndex
                ? "active"
                : "upcoming";
          const isLast = idx === steps.length - 1;
          return (
            <Fragment key={step.id}>
              <Button
                variant="unstyled"
                size="unstyled"
                type="button"
                data-slot="stepper-step"
                data-status={status}
                aria-current={status === "active" ? "step" : undefined}
                onClick={() => void handleStepClick(step)}
                className="group focus-visible:outline-halo flex cursor-pointer items-center gap-2 rounded-md focus-visible:outline-2"
              >
                <StepperIndicator
                  status={status}
                  variant={variant}
                  size={size}
                  index={idx + 1}
                  icon={step.icon}
                />
                <Typography<"span">
                  as="span"
                  className={cn(
                    "font-sans text-sm transition-colors",
                    status === "active"
                      ? "text-foreground-emphasis font-semibold"
                      : status === "completed"
                        ? "text-foreground"
                        : "text-foreground-muted",
                  )}
                >
                  {step.title}
                </Typography>
              </Button>
              {!isLast && (
                <ChevronRight
                  aria-hidden="true"
                  className="text-foreground-subtle size-4 shrink-0"
                />
              )}
            </Fragment>
          );
        })}
      </div>
    );
  }

  if (variant === "cards") {
    return (
      <Grid
        cols={4}
        gap="none"
        role="navigation"
        aria-label="Progress"
        data-slot="stepper-nav"
        className={cn("gap-3", className)}
      >
        {steps.map((step, idx) => {
          const status: StepperStepStatus =
            idx < currentIndex
              ? "completed"
              : idx === currentIndex
                ? "active"
                : "upcoming";
          return (
            <Button
              key={step.id}
              variant="unstyled"
              size="unstyled"
              type="button"
              data-slot="stepper-step"
              data-status={status}
              aria-current={status === "active" ? "step" : undefined}
              onClick={() => void handleStepClick(step)}
              className={cn(
                "focus-visible:outline-halo flex cursor-pointer flex-col justify-between gap-3 rounded-xl border p-4 text-left transition-colors focus-visible:outline-2",
                status === "active" &&
                  "border-primary bg-primary-subtle text-primary-ink",
                status === "completed" &&
                  "border-primary bg-primary-subtle text-primary-ink",
                status === "upcoming" &&
                  "border-line bg-card text-card-foreground hover:bg-section",
              )}
            >
              <div className="flex w-full items-center justify-between">
                <StepperIndicator
                  status={status}
                  variant={variant}
                  size={size}
                  index={idx + 1}
                  icon={step.icon}
                />
                <Typography<"span">
                  as="span"
                  className="bg-inset text-foreground-muted rounded-full px-2 py-0.5 font-mono text-xs tracking-wider uppercase"
                >
                  {status === "completed"
                    ? "Done"
                    : status === "active"
                      ? "Active"
                      : "Pending"}
                </Typography>
              </div>
              <div>
                <Typography
                  variant="label"
                  className="text-foreground-emphasis block"
                >
                  {step.title}
                </Typography>
                {step.description && (
                  <Typography
                    variant="fineprint"
                    className="text-foreground-muted mt-0.5 line-clamp-1 block"
                  >
                    {step.description}
                  </Typography>
                )}
              </div>
            </Button>
          );
        })}
      </Grid>
    );
  }

  if (variant === "pills") {
    return (
      <div
        role="navigation"
        aria-label="Progress"
        data-slot="stepper-nav"
        className={cn(
          "flex w-full flex-wrap items-center justify-center gap-2",
          className,
        )}
      >
        {steps.map((step, idx) => {
          const status: StepperStepStatus =
            idx < currentIndex
              ? "completed"
              : idx === currentIndex
                ? "active"
                : "upcoming";
          return (
            <Button
              key={step.id}
              variant="unstyled"
              size="unstyled"
              type="button"
              data-slot="stepper-step"
              data-status={status}
              aria-current={status === "active" ? "step" : undefined}
              onClick={() => void handleStepClick(step)}
              className={cn(
                "focus-visible:outline-halo inline-flex cursor-pointer items-center gap-2 rounded-full border px-3 py-1.5 font-sans text-xs font-medium transition-colors focus-visible:outline-2",
                status === "active" &&
                  "border-primary bg-primary text-primary-foreground",
                status === "completed" &&
                  "border-primary bg-primary-subtle text-primary-ink",
                status === "upcoming" &&
                  "border-line bg-card text-card-foreground hover:bg-section",
              )}
            >
              <StepperIndicator
                status={status}
                variant={variant}
                size="sm"
                index={idx + 1}
                icon={step.icon}
                className={
                  status === "active"
                    ? "bg-card text-card-foreground border-transparent ring-0"
                    : undefined
                }
              />
              <Typography<"span"> as="span" variant="unstyled">
                {step.title}
              </Typography>
            </Button>
          );
        })}
      </div>
    );
  }

  if (orientation === "vertical" || variant === "timeline") {
    return (
      <div
        role="navigation"
        aria-label="Progress"
        data-slot="stepper-nav"
        className={cn("flex w-full flex-col", className)}
      >
        {steps.map((step, idx) => {
          const status: StepperStepStatus =
            idx < currentIndex
              ? "completed"
              : idx === currentIndex
                ? "active"
                : "upcoming";
          const isLast = idx === steps.length - 1;
          return (
            <div key={step.id} className="flex gap-4">
              <div className="flex shrink-0 flex-col items-center">
                <Button
                  variant="unstyled"
                  size="unstyled"
                  type="button"
                  aria-current={status === "active" ? "step" : undefined}
                  aria-label={step.title}
                  onClick={() => void handleStepClick(step)}
                  className="focus-visible:outline-halo rounded-full focus-visible:outline-2"
                >
                  <StepperIndicator
                    status={status}
                    variant={variant}
                    size={size}
                    index={idx + 1}
                    icon={step.icon}
                  />
                </Button>
                {!isLast && (
                  <StepperConnector
                    orientation="vertical"
                    filled={idx < currentIndex}
                  />
                )}
              </div>
              <div
                className={cn("flex-1 pt-1 pb-6 text-left", isLast && "pb-0")}
              >
                <Typography
                  variant="label"
                  className={cn(
                    "block",
                    status === "active"
                      ? "text-foreground-emphasis font-semibold"
                      : status === "completed"
                        ? "text-foreground"
                        : "text-foreground-muted",
                  )}
                >
                  {step.title}
                </Typography>
                {step.description && (
                  <Typography
                    variant="fineprint"
                    className="text-foreground-muted mt-0.5 block"
                  >
                    {step.description}
                  </Typography>
                )}
              </div>
            </div>
          );
        })}
      </div>
    );
  }

  return (
    <div
      role="navigation"
      aria-label="Progress"
      data-slot="stepper-nav"
      className={cn("flex w-full items-start justify-between", className)}
    >
      {steps.map((step, idx) => {
        const status: StepperStepStatus =
          idx < currentIndex
            ? "completed"
            : idx === currentIndex
              ? "active"
              : "upcoming";
        const isFirst = idx === 0;
        const isLast = idx === steps.length - 1;
        return (
          <div
            key={step.id}
            data-slot="stepper-step"
            data-status={status}
            className="flex flex-1 flex-col items-center"
          >
            <div className="flex w-full items-center">
              <div
                className={cn(
                  "h-0.75 flex-1 rounded-full transition-colors duration-300",
                  isFirst
                    ? "invisible"
                    : idx <= currentIndex
                      ? "bg-primary"
                      : "bg-inset",
                )}
              />
              <Button
                variant="unstyled"
                size="unstyled"
                type="button"
                aria-current={status === "active" ? "step" : undefined}
                aria-label={step.title}
                onClick={() => void handleStepClick(step)}
                className="focus-visible:outline-halo rounded-full focus-visible:outline-2"
              >
                <StepperIndicator
                  status={status}
                  variant={variant}
                  size={size}
                  index={idx + 1}
                  icon={step.icon}
                />
              </Button>
              <div
                className={cn(
                  "h-0.75 flex-1 rounded-full transition-colors duration-300",
                  isLast
                    ? "invisible"
                    : idx < currentIndex
                      ? "bg-primary"
                      : "bg-inset",
                )}
              />
            </div>

            {variant !== "dots" && (
              <div className="mt-2.5 max-w-36 px-1 text-center">
                <Typography
                  variant="label"
                  className={cn(
                    "block text-xs sm:text-sm",
                    status === "active"
                      ? "text-foreground-emphasis font-semibold"
                      : status === "completed"
                        ? "text-foreground"
                        : "text-foreground-muted",
                  )}
                >
                  {step.title}
                </Typography>
                {step.description && (
                  <Typography
                    variant="fineprint"
                    className="text-foreground-muted mt-0.5 line-clamp-1 hidden sm:block"
                  >
                    {step.description}
                  </Typography>
                )}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

export function StepperPanel({ forStep, children, className }: StepPanelProps) {
  const { currentStepId, methods } = useStepperContext();
  if (forStep && forStep !== currentStepId) return null;

  return (
    <div data-slot="stepper-panel" className={cn("w-full", className)}>
      {typeof children === "function"
        ? children({ step: methods.currentStep, methods })
        : children}
    </div>
  );
}

export function StepperControls({
  className,
  nextLabel = "Next",
  prevLabel = "Back",
  finishLabel = "Finish",
  skipLabel = "Skip",
  nextButtonProps,
  prevButtonProps,
  finishButtonProps,
  skipButtonProps,
  onNext,
  onPrev,
  onFinish,
  onSkip,
  children,
}: StepControlsProps) {
  const { methods } = useStepperContext();

  if (typeof children === "function") {
    return (
      <div className={cn("flex gap-2", className)}>{children(methods)}</div>
    );
  }

  return (
    <div
      data-slot="stepper-controls"
      className={cn("flex items-center justify-between gap-3 pt-2", className)}
    >
      <Button
        variant="outline"
        disabled={methods.isFirst}
        onClick={() => {
          void (async () => {
            if (onPrev) {
              const ok = await onPrev(methods);
              if (ok === false) return;
            }
            void methods.prev();
          })();
        }}
        {...prevButtonProps}
      >
        {prevLabel}
      </Button>

      <div className="flex items-center gap-2">
        {methods.currentStep.skippable && !methods.isLast && (
          <Button
            variant="ghost"
            onClick={() => {
              void (async () => {
                await onSkip?.(methods.currentStep, methods);
                await methods.next();
              })();
            }}
            {...skipButtonProps}
          >
            {skipLabel}
          </Button>
        )}

        {methods.isLast ? (
          <Button
            variant="primary"
            onClick={() => void onFinish?.(methods)}
            {...finishButtonProps}
          >
            {finishLabel}
          </Button>
        ) : (
          <Button
            variant="primary"
            onClick={() => {
              void (async () => {
                if (onNext) {
                  const ok = await onNext(methods);
                  if (ok === false) return;
                }
                await methods.next();
              })();
            }}
            {...nextButtonProps}
          >
            {nextLabel}
          </Button>
        )}
      </div>
    </div>
  );
}

export function StepperTitle({ className, ...props }: StepTitleProps) {
  return (
    <Typography<"h3">
      as="h3"
      variant="h5"
      data-slot="stepper-title"
      className={cn("text-foreground-emphasis", className)}
      {...props}
    />
  );
}

export function StepperDescription({
  className,
  ...props
}: StepDescriptionProps) {
  return (
    <Typography<"p">
      as="p"
      variant="subtext"
      data-slot="stepper-description"
      className={cn("text-foreground-muted", className)}
      {...props}
    />
  );
}

export function StepperProgress({ className, ...props }: StepProgressProps) {
  const { methods } = useStepperContext();
  return (
    <div
      role="progressbar"
      aria-label="Step progress"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(methods.progress)}
      data-slot="stepper-progress"
      className={cn(
        "bg-inset h-1.5 w-full overflow-hidden rounded-full",
        className,
      )}
      {...props}
    >
      <div
        className="bg-primary h-full rounded-full transition-all duration-300"
        style={{ width: `${methods.progress}%` }}
      />
    </div>
  );
}

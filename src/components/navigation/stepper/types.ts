import type * as React from "react";

import type { ButtonProps } from "#components/primitives/button";

export type StepperStepStatus = "upcoming" | "active" | "completed";
export type StepperOrientation = "horizontal" | "vertical";
export type StepperVariant =
  "default" | "inline" | "segmented" | "cards" | "dots" | "pills" | "timeline";
export type StepperSize = "sm" | "md" | "lg";

export interface StepDefinition {
  id: string;
  title: string;
  description?: string | undefined;
  icon?: React.ReactNode | undefined;
  skippable?: boolean | undefined;
  optional?: boolean | undefined;
}

export interface StepperMethods {
  steps: StepDefinition[];
  currentStep: StepDefinition;
  currentIndex: number;
  isFirst: boolean;
  isLast: boolean;
  next: () => Promise<void> | void;
  prev: () => Promise<void> | void;
  goTo: (id: string) => Promise<boolean | void> | boolean | void;
  reset: () => void;
  statusOf: (id: string) => StepperStepStatus;
  progress: number;
}

export interface StepperContextValue {
  steps: StepDefinition[];
  currentStepId: string;
  currentIndex: number;
  orientation: StepperOrientation;
  variant: StepperVariant;
  size: StepperSize;
  methods: StepperMethods;
  onStepClick?:
    | ((step: StepDefinition) => Promise<boolean | void> | boolean | void)
    | undefined;
}

export interface StepperProviderProps {
  steps?: StepDefinition[] | undefined;
  initialStep?: string | undefined;
  orientation?: StepperOrientation | undefined;
  variant?: StepperVariant | undefined;
  size?: StepperSize | undefined;
  className?: string | undefined;
  children:
    | React.ReactNode
    | ((context: { methods: StepperMethods }) => React.ReactNode);
  onStepClick?:
    | ((step: StepDefinition) => Promise<boolean | void> | boolean | void)
    | undefined;
  onStepChange?: ((step: StepDefinition) => void) | undefined;
}

export interface StepperNavigationProps {
  className?: string | undefined;
  onStepClick?:
    | ((step: StepDefinition) => Promise<boolean | void> | boolean | void)
    | undefined;
}

export interface StepIndicatorProps extends React.HTMLAttributes<HTMLDivElement> {
  status?: StepperStepStatus | undefined;
  variant?: StepperVariant | undefined;
  size?: StepperSize | undefined;
  index?: number | undefined;
  icon?: React.ReactNode | undefined;
}

export interface StepConnectorProps extends React.HTMLAttributes<HTMLDivElement> {
  orientation?: StepperOrientation | undefined;
  filled?: boolean | undefined;
}

export interface StepPanelProps {
  forStep?: string | undefined;
  children:
    | React.ReactNode
    | ((props: {
        step: StepDefinition;
        methods: StepperMethods;
      }) => React.ReactNode);
  className?: string | undefined;
}

export interface StepControlsProps {
  className?: string | undefined;
  nextLabel?: React.ReactNode | undefined;
  prevLabel?: React.ReactNode | undefined;
  finishLabel?: React.ReactNode | undefined;
  skipLabel?: React.ReactNode | undefined;
  nextButtonProps?: Partial<ButtonProps> | undefined;
  prevButtonProps?: Partial<ButtonProps> | undefined;
  finishButtonProps?: Partial<ButtonProps> | undefined;
  skipButtonProps?: Partial<ButtonProps> | undefined;
  onNext?:
    | ((methods: StepperMethods) => Promise<boolean | void> | boolean | void)
    | undefined;
  onPrev?:
    | ((methods: StepperMethods) => Promise<boolean | void> | boolean | void)
    | undefined;
  onFinish?: ((methods: StepperMethods) => Promise<void> | void) | undefined;
  onSkip?:
    | ((step: StepDefinition, methods: StepperMethods) => Promise<void> | void)
    | undefined;
  children?:
    | ((methods: StepperMethods) => React.ReactNode)
    | React.ReactNode
    | undefined;
}

export type StepTitleProps = Omit<
  React.HTMLAttributes<HTMLHeadingElement>,
  "color"
>;
export type StepDescriptionProps = Omit<
  React.HTMLAttributes<HTMLParagraphElement>,
  "color"
>;
export type StepProgressProps = React.HTMLAttributes<HTMLDivElement>;

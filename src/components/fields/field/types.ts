import type * as React from "react";

export type FieldOrientation = "vertical" | "horizontal";

export interface FieldContextValue {
  id: string;
  descriptionId: string;
  errorId: string;
  isInvalid: boolean;
  isRequired: boolean;
  orientation: FieldOrientation;
}

export interface FieldProps extends React.ComponentProps<"div"> {
  id?: string | undefined;
  orientation?: FieldOrientation | undefined;
  required?: boolean | undefined;
  isInvalid?: boolean | undefined;
}

export interface FieldLabelProps extends Omit<
  React.ComponentProps<"label">,
  "color"
> {
  htmlFor?: string | undefined;
}

export type FieldDescriptionProps = Omit<React.ComponentProps<"p">, "color">;

export interface FieldErrorProps extends React.ComponentProps<"div"> {
  errors?: Array<{ message?: string } | undefined | string> | undefined;
}

export type FieldRequiredIndicatorProps = Omit<
  React.ComponentProps<"span">,
  "color"
>;

export type FieldGroupProps = React.ComponentProps<"div">;

export interface FloatingFieldProps extends React.ComponentProps<"div"> {
  /** Accessible label floated onto the outer control border notch. */
  label: React.ReactNode;
  /** Optional control id associated with the floating label (`htmlFor`). */
  htmlFor?: string | undefined;
  /** Displays a required asterisk next to the label. */
  required?: boolean | undefined;
  /** Highlights the floating label with destructive ink. */
  isInvalid?: boolean | undefined;
  /**
   * Controls float behavior. `"auto"` lifts on focus, non-empty value, or
   * autofill; `"always"` keeps the label visible on the border notch.
   * @defaultValue "auto"
   */
  float?: "auto" | "always" | undefined;
  /** Optional className applied to the floating label element. */
  labelClassName?: string | undefined;
}

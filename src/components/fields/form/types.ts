import type * as React from "react";
import type {
  Control,
  ControllerFieldState,
  ControllerRenderProps,
  DefaultValues,
  FieldError,
  FieldErrors,
  FieldPath,
  FieldPathValue,
  FieldValues,
  UseFormReturn,
  UseFormStateReturn,
  ValidationMode,
} from "react-hook-form";
import type { z } from "zod";

import type { AlertProps } from "#components/feedback/alert";
import type { ButtonProps } from "#components/primitives/button";
import type { InputProps } from "#components/fields/input";
import type { LabelProps } from "#components/fields/label";
import type { LocationInputProps } from "#components/fields/location-input";
import type { OtpInputProps } from "#components/fields/otp-input";
import type { PhoneInputProps } from "#components/fields/phone-input";
import type { SearchInputProps } from "#components/fields/search-input";
import type { SignaturePadProps } from "#components/fields/signature-pad";
import type { TextareaProps } from "#components/fields/textarea";
import type { UploadInputProps } from "#components/fields/upload-input";

export interface FormContextValue<
  TFieldValues extends FieldValues = FieldValues,
> {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  form: UseFormReturn<TFieldValues, any, any>;
  toastOnSuccess?:
    string | ((data: TFieldValues) => string | void) | boolean | undefined;
  toastOnError?: boolean | ((error: unknown) => string | void) | undefined;
}

export interface FormFieldContextValue<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
> {
  id: string;
  name: TName;
  formItemId: string;
  formDescriptionId: string;
  formMessageId: string;
  error?: FieldError | undefined;
  isInvalid: boolean;
  isDirty: boolean;
  isTouched: boolean;
}

export interface FormProps<
  TFieldValues extends FieldValues = FieldValues,
> extends Omit<React.ComponentProps<"form">, "onSubmit" | "onError"> {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  form: UseFormReturn<TFieldValues, any, any>;
  onSubmit?:
    | ((data: TFieldValues, event?: React.BaseSyntheticEvent) => unknown)
    | undefined;
  onError?:
    | ((
        errors: FieldErrors<TFieldValues>,
        event?: React.BaseSyntheticEvent,
      ) => unknown)
    | undefined;
  toastOnSuccess?:
    string | ((data: TFieldValues) => string | void) | boolean | undefined;
  toastOnError?: boolean | ((error: unknown) => string | void) | undefined;
  ref?: React.Ref<HTMLFormElement> | undefined;
}

export interface FormFieldRenderProps<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
> {
  field: ControllerRenderProps<TFieldValues, TName>;
  fieldState: ControllerFieldState;
  formState: UseFormStateReturn<TFieldValues>;
}

export interface FormFieldProps<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
> {
  name: TName;
  control?: Control<TFieldValues> | undefined;
  defaultValue?: FieldPathValue<TFieldValues, TName> | undefined;
  shouldUnregister?: boolean | undefined;
  render?:
    | ((props: FormFieldRenderProps<TFieldValues, TName>) => React.ReactNode)
    | undefined;
  children?:
    | React.ReactNode
    | ((props: FormFieldRenderProps<TFieldValues, TName>) => React.ReactNode)
    | undefined;
}

export interface FormItemProps extends React.ComponentProps<"div"> {
  ref?: React.Ref<HTMLDivElement> | undefined;
}

export interface FormLabelProps extends Omit<LabelProps, "htmlFor"> {
  htmlFor?: string | undefined;
}

export interface FormControlProps extends React.ComponentProps<"div"> {
  asChild?: boolean | undefined;
}

export interface FormDescriptionProps extends Omit<
  React.ComponentProps<"p">,
  "color"
> {
  ref?: React.Ref<HTMLParagraphElement> | undefined;
}

export interface FormErrorProps extends Omit<
  React.ComponentProps<"p">,
  "color"
> {
  ref?: React.Ref<HTMLParagraphElement> | undefined;
}

export interface FormAlertProps extends Omit<AlertProps, "title" | "children"> {
  title?: string | undefined;
  children?: React.ReactNode | undefined;
  showRootErrorOnly?: boolean | undefined;
}

export interface FormSubmitProps extends ButtonProps {
  loadingText?: string | undefined;
  autoDisable?: boolean | undefined;
}

export type FormResetProps = ButtonProps;

export interface FormRowProps extends React.ComponentProps<"div"> {
  ref?: React.Ref<HTMLDivElement> | undefined;
}

export interface FormGridProps extends React.ComponentProps<"div"> {
  cols?: 1 | 2 | 3 | 4 | 5 | 6 | 12 | undefined;
  ref?: React.Ref<HTMLDivElement> | undefined;
}

export interface FormSectionProps extends Omit<
  React.ComponentProps<"section">,
  "title"
> {
  title?: React.ReactNode | undefined;
  description?: React.ReactNode | undefined;
  ref?: React.Ref<HTMLElement> | undefined;
}

export interface FormActionsProps extends React.ComponentProps<"div"> {
  align?: "left" | "center" | "right" | "between" | undefined;
  ref?: React.Ref<HTMLDivElement> | undefined;
}

export interface FormBoundControlBase<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
> {
  name: TName;
  label?: React.ReactNode | undefined;
  description?: React.ReactNode | undefined;
  required?: boolean | undefined;
  containerClassName?: string | undefined;
}

export interface FormBoundInputProps<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
>
  extends
    FormBoundControlBase<TFieldValues, TName>,
    Omit<
      InputProps,
      "name" | "defaultValue" | "value" | "onChange" | "onBlur"
    > {
  isFloating?: boolean | undefined;
}

export interface FormBoundPasswordProps<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
> extends FormBoundInputProps<TFieldValues, TName> {
  showToggle?: boolean | undefined;
}

export interface FormBoundTextareaProps<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
>
  extends
    FormBoundControlBase<TFieldValues, TName>,
    Omit<
      TextareaProps,
      "name" | "defaultValue" | "value" | "onChange" | "onBlur"
    > {
  isFloating?: boolean | undefined;
}

export interface FormSelectOption {
  label: React.ReactNode;
  value: string;
  disabled?: boolean | undefined;
}

export interface FormBoundSelectProps<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
> extends FormBoundControlBase<TFieldValues, TName> {
  options: FormSelectOption[];
  placeholder?: string | undefined;
  disabled?: boolean | undefined;
  triggerClassName?: string | undefined;
  contentClassName?: string | undefined;
}

export interface FormBoundCheckboxProps<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
> extends FormBoundControlBase<TFieldValues, TName> {
  variant?: "default" | "card" | undefined;
  disabled?: boolean | undefined;
}

export interface FormBoundSwitchProps<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
> extends FormBoundControlBase<TFieldValues, TName> {
  disabled?: boolean | undefined;
}

export interface FormRadioOption {
  label: React.ReactNode;
  value: string;
  description?: React.ReactNode | undefined;
  disabled?: boolean | undefined;
}

export interface FormBoundRadioGroupProps<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
> extends FormBoundControlBase<TFieldValues, TName> {
  options: FormRadioOption[];
  variant?: "default" | "card" | "pill" | undefined;
  orientation?: "horizontal" | "vertical" | undefined;
  disabled?: boolean | undefined;
}

export interface FormBoundDatePickerProps<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
> extends FormBoundControlBase<TFieldValues, TName> {
  placeholder?: string | undefined;
  disabled?: boolean | undefined;
  enableYearMonthSelect?: boolean | undefined;
  timeFormat?: "12" | "24" | undefined;
  fromYear?: number | undefined;
  toYear?: number | undefined;
}

export interface FormBoundPhoneProps<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
>
  extends
    FormBoundControlBase<TFieldValues, TName>,
    Omit<PhoneInputProps, "name" | "value" | "onChange" | "ref"> {}

export interface FormBoundOtpProps<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
>
  extends
    FormBoundControlBase<TFieldValues, TName>,
    Omit<
      OtpInputProps,
      "value" | "onChange" | "name" | "containerClassName" | "ref"
    > {}

export interface FormBoundUploadProps<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
>
  extends
    FormBoundControlBase<TFieldValues, TName>,
    Omit<UploadInputProps, "value" | "onChange" | "description" | "ref"> {}

export interface FormBoundLocationProps<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
>
  extends
    FormBoundControlBase<TFieldValues, TName>,
    Omit<
      LocationInputProps,
      "name" | "value" | "onChange" | "ref" | "containerClassName"
    > {
  /** Save formatted label string (default) or full LocationOption object. */
  valueMode?: "label" | "object" | undefined;
}

export interface FormBoundSearchProps<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
>
  extends
    FormBoundControlBase<TFieldValues, TName>,
    Omit<
      SearchInputProps,
      "name" | "value" | "onChange" | "ref" | "containerClassName"
    > {}

export interface FormBoundSignaturePadProps<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
>
  extends
    FormBoundControlBase<TFieldValues, TName>,
    Omit<SignaturePadProps, "name" | "value" | "onChange" | "ref" | "label"> {
  /** Optional accessible name forwarded to the inner drawing canvas. */
  canvasLabel?: string | undefined;
}

export interface DefineFormOptions<TSchema extends z.ZodType> {
  schema: TSchema;
  defaultValues?: DefaultValues<z.infer<TSchema>> | undefined;
  mode?: keyof ValidationMode | undefined;
}

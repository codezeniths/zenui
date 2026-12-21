import type { CountryCode } from "libphonenumber-js";

import type { InputProps } from "#components/fields/input";

export interface CountryOption {
  code: CountryCode;
  name: string;
  dialCode: string;
}

export interface PhoneInputProps extends Omit<
  InputProps,
  "value" | "defaultValue" | "onChange" | "size" | "variant"
> {
  country?: CountryCode | undefined;
  defaultCountry?: CountryCode | undefined;
  onCountryChange?: ((country: CountryCode) => void) | undefined;
  countries?: CountryOption[] | undefined;
  value?: string | undefined;
  defaultValue?: string | undefined;
  onChange?: ((value: string) => void) | undefined;
  size?: "sm" | "md" | "lg" | undefined;
  shape?: "rounded" | "pill" | "square" | undefined;
  variant?: "default" | "subtle" | "underlined" | undefined;
  containerClassName?: string | undefined;
}

"use client";

import {
  AsYouType,
  type CountryCode,
  getCountries,
  getCountryCallingCode,
} from "libphonenumber-js";
import { type ChangeEvent, type Ref, useMemo, useState } from "react";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "#components/controls/select";
import { cn } from "#lib/cn";
import { Input } from "#components/fields/input";
import { Typography } from "#components/primitives/typography";

import type { CountryOption, PhoneInputProps } from "./types";
import { phoneInputContainerVariants } from "./phone-input.variants";

export function getCountryFlag(code: string): string {
  return code
    .toUpperCase()
    .replace(/./g, (char) => String.fromCodePoint(127397 + char.charCodeAt(0)));
}

const displayNames =
  typeof Intl !== "undefined" && Intl.DisplayNames
    ? new Intl.DisplayNames(["en"], { type: "region" })
    : null;

export const ALL_COUNTRIES: CountryOption[] = getCountries()
  .map((code) => {
    let name: string = code;
    try {
      name = displayNames?.of(code) || code;
    } catch {
      name = code;
    }
    let dialCode = "+1";
    try {
      dialCode = `+${getCountryCallingCode(code)}`;
    } catch {
      dialCode = "+1";
    }
    return { code, name, dialCode };
  })
  .sort((a, b) => a.name.localeCompare(b.name));

export const DEFAULT_COUNTRIES = ALL_COUNTRIES;

export function PhoneInput({
  ref,
  country: controlledCountry,
  defaultCountry = "US",
  onCountryChange,
  countries = ALL_COUNTRIES,
  value,
  defaultValue = "",
  onChange,
  size = "md",
  shape = "rounded",
  variant = "default",
  isError = false,
  containerClassName,
  className,
  placeholder = "Phone number",
  ...props
}: PhoneInputProps & { ref?: Ref<HTMLInputElement> }) {
  const [uncontrolledCountry, setUncontrolledCountry] =
    useState<CountryCode>(defaultCountry);
  const activeCountry = controlledCountry ?? uncontrolledCountry;

  const [phoneText, setPhoneText] = useState(defaultValue);
  const currentText = typeof value === "string" ? value : phoneText;

  const handleCountryChange = (nextCountry: string) => {
    const code = nextCountry as CountryCode;
    if (!controlledCountry) {
      setUncontrolledCountry(code);
    }
    onCountryChange?.(code);
  };

  const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value;
    const formatted = new AsYouType(activeCountry).input(raw);
    if (value === undefined) {
      setPhoneText(formatted);
    }
    onChange?.(formatted);
  };

  const selectedCountry = useMemo(() => {
    return (
      countries.find((c) => c.code === activeCountry) ?? {
        code: activeCountry,
        name: activeCountry,
        dialCode: "+1",
      }
    );
  }, [countries, activeCountry]);

  return (
    <div
      data-slot="phone-input"
      data-variant={variant}
      data-invalid={isError ? "true" : undefined}
      className={cn(
        phoneInputContainerVariants({ size, shape, variant }),
        isError && "border-destructive ring-destructive",
        containerClassName,
      )}
    >
      <Select value={activeCountry} onValueChange={handleCountryChange}>
        <SelectTrigger
          size="sm"
          aria-label="Country code"
          className={cn(
            "border-line text-section-foreground h-full w-auto min-w-21 shrink-0 rounded-none border-0 border-r px-2.5 font-sans text-xs font-medium shadow-none focus-visible:ring-0 focus-visible:outline-none",
            variant === "underlined"
              ? "bg-transparent pl-0 hover:bg-transparent"
              : "bg-section hover:bg-section",
          )}
        >
          <SelectValue>
            <div className="inline-flex items-center gap-1.5 leading-none whitespace-nowrap select-none">
              <Typography<"span">
                as="span"
                variant="unstyled"
                className="text-sm leading-none"
              >
                {getCountryFlag(activeCountry)}
              </Typography>
              <Typography<"span">
                as="span"
                variant="unstyled"
                className="text-section-foreground-muted font-mono text-xs leading-none tabular-nums"
              >
                {selectedCountry.dialCode}
              </Typography>
            </div>
          </SelectValue>
        </SelectTrigger>
        <SelectContent position="popper" className="zen-phone-input-content">
          {countries.map((c) => (
            <SelectItem key={c.code} value={c.code} className="text-xs">
              <div className="flex w-full min-w-0 items-center justify-between gap-3">
                <div className="flex min-w-0 items-center gap-2">
                  <Typography<"span">
                    as="span"
                    variant="unstyled"
                    className="shrink-0 text-sm leading-none"
                  >
                    {getCountryFlag(c.code)}
                  </Typography>
                  <Typography<"span">
                    as="span"
                    variant="unstyled"
                    className="truncate leading-none"
                  >
                    {c.name}
                  </Typography>
                </div>
                <Typography<"span">
                  as="span"
                  variant="unstyled"
                  className="text-popover-foreground-muted shrink-0 font-mono text-xs leading-none tabular-nums"
                >
                  {c.dialCode}
                </Typography>
              </div>
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      <Input
        ref={ref}
        type="tel"
        value={currentText}
        onChange={handleInputChange}
        placeholder={placeholder}
        className={cn(
          "text-field-foreground h-full flex-1 rounded-none border-0 bg-transparent px-3 font-sans shadow-none focus-visible:ring-0 focus-visible:outline-none",
          className,
        )}
        {...props}
      />
    </div>
  );
}

"use client";

import { Globe, Loader2, MapPin, X } from "lucide-react";
import { type Ref, useId } from "react";

import {
  Popover,
  PopoverAnchor,
  PopoverContent,
} from "#components/overlay/popover";
import { Button } from "#components/primitives/button";
import { cn } from "#lib/cn";
import { Input } from "#components/fields/input";
import { ScrollArea } from "#components/layout/scrollable";
import { Typography } from "#components/primitives/typography";

import {
  locationDropdownVariants,
  locationInputVariants,
  locationItemVariants,
} from "./location-input.variants";
import type { LocationInputProps } from "./types";
import { useLocation } from "./use-location";

/**
 * Accessible location autocomplete input with pluggable geocoding architecture.
 * Defaults to OpenStreetMap Photon API with debouncing and query cancellation.
 */
export function LocationInput({
  ref,
  id,
  value,
  defaultValue,
  onChange,
  onTextChange,
  fetchLocations,
  options,
  layer = "city",
  debounceMs = 300,
  minQueryLength = 2,
  isClearable = true,
  isLoading: externalLoading,
  isError = false,
  "aria-invalid": ariaInvalid,
  emptyMessage,
  containerClassName,
  leadingIcon,
  placeholder = "Search city or country...",
  disabled = false,
  size = "md",
  shape = "rounded",
  variant = "default",
  className,
  ...props
}: LocationInputProps & { ref?: Ref<HTMLInputElement> }) {
  const generatedId = useId();
  const inputId = id || `location-${generatedId}`;
  const listboxId = `${inputId}-listbox`;

  const {
    inputValue,
    suggestions,
    isOpen,
    isLoading: internalLoading,
    activeIndex,
    selectedOption,
    setIsOpen,
    handleInputChange,
    handleSelectOption,
    handleClear,
    handleFocus,
    handleKeyDown,
  } = useLocation({
    value,
    defaultValue,
    onChange,
    onTextChange,
    fetchLocations,
    options,
    layer,
    debounceMs,
    minQueryLength,
  });

  const isLoading = externalLoading ?? internalLoading;
  const hasError = isError || ariaInvalid === true || ariaInvalid === "true";

  return (
    <Popover open={isOpen && !disabled} onOpenChange={setIsOpen}>
      <PopoverAnchor asChild>
        <div
          data-slot="location-input-container"
          data-variant={variant}
          data-invalid={hasError ? "true" : undefined}
          className={cn(
            locationInputVariants({ size, shape, variant }),
            hasError &&
              "border-destructive focus-within:border-destructive focus-within:ring-destructive",
            disabled && "pointer-events-none cursor-not-allowed opacity-50",
            containerClassName,
          )}
        >
          {leadingIcon ?? (
            <MapPin
              aria-hidden="true"
              className="text-foreground-muted group-focus-within/location:text-primary-ink size-4 shrink-0 transition-colors"
            />
          )}

          <Input
            ref={ref}
            id={inputId}
            type="text"
            role="combobox"
            aria-expanded={isOpen && !disabled}
            aria-haspopup="listbox"
            aria-autocomplete="list"
            aria-controls={listboxId}
            aria-activedescendant={
              activeIndex >= 0 ? `${listboxId}-opt-${activeIndex}` : undefined
            }
            aria-invalid={hasError ? "true" : undefined}
            value={inputValue}
            onChange={handleInputChange}
            onFocus={handleFocus}
            onKeyDown={handleKeyDown}
            placeholder={placeholder}
            disabled={disabled}
            autoComplete="off"
            className={cn(
              "h-full flex-1 rounded-none border-0 bg-transparent px-0 focus-visible:border-0 focus-visible:ring-0",
              className,
            )}
            {...props}
          />

          <div className="flex shrink-0 items-center gap-1">
            {isLoading && (
              <Loader2
                aria-hidden="true"
                className="text-primary-ink size-3.5 shrink-0 animate-spin"
              />
            )}

            {isClearable && Boolean(inputValue) && !disabled && (
              <Button
                type="button"
                variant="ghost"
                size="icon-xs"
                onClick={handleClear}
                aria-label="Clear location input"
                className="text-foreground-subtle hover:text-foreground size-6"
              >
                <X aria-hidden="true" className="size-3.5" />
              </Button>
            )}

            <Button
              type="button"
              variant="ghost"
              size="icon-xs"
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Toggle location dropdown"
              className="text-foreground-subtle hover:text-foreground size-6"
            >
              <Globe aria-hidden="true" className="size-3.5" />
            </Button>
          </div>
        </div>
      </PopoverAnchor>

      <PopoverContent
        align="start"
        side="bottom"
        sideOffset={6}
        portal={false}
        aria-label="Location suggestions"
        onOpenAutoFocus={(e) => e.preventDefault()}
        className={cn(locationDropdownVariants())}
      >
        <div className="border-line mb-1 flex items-center gap-1.5 border-b px-3 py-1.5">
          <MapPin
            aria-hidden="true"
            className="text-primary-ink size-3 shrink-0"
          />
          <Typography
            as="span"
            className="text-popover-foreground-muted block text-xs font-semibold tracking-wider uppercase"
          >
            Worldwide Locations
          </Typography>
        </div>

        {isLoading && suggestions.length === 0 ? (
          <div className="flex flex-col items-center justify-center gap-2 px-4 py-6">
            <Loader2
              aria-hidden="true"
              className="text-primary-ink size-5 animate-spin"
            />
            <Typography
              as="span"
              className="text-popover-foreground-muted text-xs"
            >
              Searching worldwide locations...
            </Typography>
          </div>
        ) : suggestions.length === 0 ? (
          <div className="px-4 py-6 text-center">
            <Typography
              as="p"
              className="text-popover-foreground-muted text-xs"
            >
              {emptyMessage ?? "No matching locations found"}
            </Typography>
          </div>
        ) : (
          <ScrollArea className="zen-location-scroll">
            <div
              role="listbox"
              id={listboxId}
              aria-label="Locations"
              className="flex flex-col gap-0.5 p-0.5"
            >
              {suggestions.map((item, index) => {
                const isActive = index === activeIndex;
                const isSelected = selectedOption?.label === item.label;

                return (
                  <Button
                    key={item.id ?? `${item.label}-${index}`}
                    id={`${listboxId}-opt-${index}`}
                    variant="unstyled"
                    size="unstyled"
                    type="button"
                    role="option"
                    tabIndex={-1}
                    aria-selected={isSelected}
                    data-active={isActive ? "true" : undefined}
                    onClick={() => handleSelectOption(item)}
                    className={cn(
                      locationItemVariants({ isActive, isSelected }),
                    )}
                  >
                    <div className="flex min-w-0 items-center gap-2 pr-2">
                      <MapPin
                        aria-hidden="true"
                        className="text-popover-foreground-muted group-hover/item:text-primary-ink size-3.5 shrink-0 transition-colors"
                      />
                      <div className="flex min-w-0 flex-col">
                        <Typography
                          as="span"
                          className="text-popover-foreground truncate text-xs font-medium"
                        >
                          {item.city || item.label}
                        </Typography>
                        {(item.state || item.country) && (
                          <Typography
                            as="span"
                            className="text-popover-foreground-muted truncate text-xs"
                          >
                            {[item.state, item.country]
                              .filter(Boolean)
                              .join(", ")}
                          </Typography>
                        )}
                      </div>
                    </div>
                    {item.countryCode && (
                      <Typography
                        as="span"
                        className="border-line bg-inset text-foreground-subtle ml-2 shrink-0 rounded border px-1.5 py-0.5 font-mono text-xs"
                      >
                        {item.countryCode}
                      </Typography>
                    )}
                  </Button>
                );
              })}
            </div>
          </ScrollArea>
        )}
      </PopoverContent>
    </Popover>
  );
}

"use client";

import {
  type ChangeEvent,
  type KeyboardEvent,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";

import type {
  LocationInputValue,
  LocationOption,
  PhotonResponse,
} from "./types";

/**
 * Built-in default fetcher using OpenStreetMap Photon Geocoder.
 */
export async function defaultFetchPhoton(
  query: string,
  signal?: AbortSignal,
  layer: "city" | "country" | "all" = "city",
): Promise<LocationOption[]> {
  const trimmed = query.trim();
  if (!trimmed) return [];

  const layerParam =
    layer === "all" ? "" : `&layer=${encodeURIComponent(layer)}`;
  const url = `https://photon.komoot.io/api/?q=${encodeURIComponent(trimmed)}&limit=8${layerParam}`;

  const fetchInit: RequestInit = signal ? { signal } : {};
  const response = await fetch(url, fetchInit);
  if (!response.ok) {
    throw new Error(
      `Photon geocoding request failed with status: ${response.status}`,
    );
  }

  const data = (await response.json()) as PhotonResponse;

  return (Array.isArray(data?.features) ? data.features : [])
    .map((feat): LocationOption | null => {
      const p = feat.properties || {};
      const primary = p.name || p.city || p.locality || "";
      const state = p.state || p.county || "";
      const country = p.country || "";

      if (!primary && !country) return null;

      const parts = [primary, state, country].filter(Boolean);
      const label = parts.join(", ");

      const option: LocationOption = {
        id: p.osm_id
          ? String(p.osm_id)
          : `${label}-${feat.geometry?.coordinates?.join(",")}`,
        label,
        city: p.city || primary,
        raw: feat,
      };

      if (state) option.state = state;
      if (country) option.country = country;
      if (p.countrycode) option.countryCode = p.countrycode.toUpperCase();
      if (p.postcode) option.postcode = p.postcode;
      if (feat.geometry?.coordinates) {
        option.coordinates = feat.geometry.coordinates;
      }

      return option;
    })
    .filter((loc): loc is LocationOption => loc !== null);
}

export interface UseLocationOptions {
  value?: LocationInputValue | undefined;
  defaultValue?: LocationInputValue | undefined;
  onChange?: ((location: LocationOption | null) => void) | undefined;
  onTextChange?: ((query: string) => void) | undefined;
  fetchLocations?:
    | ((query: string, signal?: AbortSignal) => Promise<LocationOption[]>)
    | undefined;
  options?: LocationOption[] | undefined;
  layer?: ("city" | "country" | "all") | undefined;
  debounceMs?: number | undefined;
  minQueryLength?: number | undefined;
}

function getLabelFromValue(val: LocationInputValue | undefined): string {
  if (!val) return "";
  if (typeof val === "string") return val;
  return val.label ?? "";
}

export function useLocation({
  value,
  defaultValue,
  onChange,
  onTextChange,
  fetchLocations,
  options,
  layer = "city",
  debounceMs = 300,
  minQueryLength = 2,
}: UseLocationOptions = {}) {
  const [uncontrolledInput, setUncontrolledInput] = useState<string>(() =>
    getLabelFromValue(defaultValue),
  );
  const [draftInput, setDraftInput] = useState<string | null>(null);
  const [suggestions, setSuggestions] = useState<LocationOption[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const [uncontrolledSelected, setUncontrolledSelected] =
    useState<LocationOption | null>(() => {
      if (defaultValue && typeof defaultValue === "object") return defaultValue;
      return null;
    });

  const inputValue =
    draftInput !== null
      ? draftInput
      : value !== undefined
        ? getLabelFromValue(value)
        : uncontrolledInput;

  const selectedOption =
    value !== undefined
      ? value && typeof value === "object"
        ? value
        : null
      : uncontrolledSelected;

  const abortControllerRef = useRef<AbortController | null>(null);
  const debounceTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (debounceTimerRef.current) {
        clearTimeout(debounceTimerRef.current);
      }
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
    };
  }, []);

  const search = useCallback(
    async (queryText: string) => {
      const trimmed = queryText.trim();
      if (trimmed.length < minQueryLength) {
        setSuggestions([]);
        setIsLoading(false);
        return;
      }

      if (options && options.length > 0) {
        const lower = trimmed.toLowerCase();
        const matches = options.filter(
          (opt) =>
            opt.label.toLowerCase().includes(lower) ||
            opt.city?.toLowerCase().includes(lower) ||
            opt.country?.toLowerCase().includes(lower),
        );
        setSuggestions(matches);
        setIsLoading(false);
        setActiveIndex(-1);
        return;
      }

      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
      const controller = new AbortController();
      abortControllerRef.current = controller;

      setIsLoading(true);

      try {
        const results = fetchLocations
          ? await fetchLocations(trimmed, controller.signal)
          : await defaultFetchPhoton(trimmed, controller.signal, layer);

        if (!controller.signal.aborted) {
          setSuggestions(results);
          setActiveIndex(-1);
        }
      } catch (err: unknown) {
        if (
          err &&
          typeof err === "object" &&
          "name" in err &&
          err.name === "AbortError"
        ) {
          return;
        }
        if (!controller.signal.aborted) {
          setSuggestions([]);
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    },
    [fetchLocations, layer, minQueryLength, options],
  );

  const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    const nextVal = e.target.value;
    if (value !== undefined) {
      setDraftInput(nextVal);
    } else {
      setUncontrolledInput(nextVal);
    }
    onTextChange?.(nextVal);

    if (debounceTimerRef.current) {
      clearTimeout(debounceTimerRef.current);
    }

    if (nextVal.trim().length < minQueryLength) {
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
      setSuggestions([]);
      setIsLoading(false);
      setIsOpen(false);
      setActiveIndex(-1);
      return;
    }

    setIsOpen(true);
    debounceTimerRef.current = setTimeout(() => {
      void search(nextVal);
    }, debounceMs);
  };

  const handleSelectOption = (option: LocationOption) => {
    if (debounceTimerRef.current) {
      clearTimeout(debounceTimerRef.current);
    }
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }
    setIsLoading(false);
    setDraftInput(null);
    if (value === undefined) {
      setUncontrolledInput(option.label);
      setUncontrolledSelected(option);
    }
    setIsOpen(false);
    setActiveIndex(-1);
    onChange?.(option);
  };

  const handleClear = () => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }
    if (debounceTimerRef.current) {
      clearTimeout(debounceTimerRef.current);
    }
    setDraftInput(null);
    if (value === undefined) {
      setUncontrolledInput("");
      setUncontrolledSelected(null);
    }
    setSuggestions([]);
    setIsOpen(false);
    setActiveIndex(-1);
    onChange?.(null);
    onTextChange?.("");
  };

  const handleFocus = () => {
    if (inputValue.trim().length >= minQueryLength && suggestions.length > 0) {
      setIsOpen(true);
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (!isOpen) {
      if (
        (e.key === "ArrowDown" || e.key === "ArrowUp") &&
        suggestions.length > 0
      ) {
        e.preventDefault();
        setIsOpen(true);
      }
      return;
    }

    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((prev) => (prev < suggestions.length - 1 ? prev + 1 : 0));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((prev) => (prev > 0 ? prev - 1 : suggestions.length - 1));
    } else if (e.key === "Enter") {
      if (activeIndex >= 0 && suggestions[activeIndex]) {
        e.preventDefault();
        handleSelectOption(suggestions[activeIndex]);
      }
    } else if (e.key === "Escape") {
      e.preventDefault();
      setIsOpen(false);
      setActiveIndex(-1);
    } else if (e.key === "Tab") {
      setIsOpen(false);
    }
  };

  return {
    inputValue,
    suggestions,
    isOpen,
    isLoading,
    activeIndex,
    selectedOption,
    setIsOpen,
    setActiveIndex,
    handleInputChange,
    handleSelectOption,
    handleClear,
    handleFocus,
    handleKeyDown,
    search,
  };
}

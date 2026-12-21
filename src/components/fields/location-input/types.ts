import type { ComponentProps, ReactNode } from "react";
import type { VariantProps } from "class-variance-authority";

import type { locationInputVariants } from "./location-input.variants";

/**
 * Normalized location option returned by geocoders and search providers.
 */
export interface LocationOption {
  /** Unique identifier or OSM ID. */
  id?: string | number | undefined;
  /** Primary formatted human-readable label. */
  label: string;
  /** City or municipality name. */
  city?: string | undefined;
  /** State, province, or region. */
  state?: string | undefined;
  /** Country name. */
  country?: string | undefined;
  /** Two-letter ISO country code. */
  countryCode?: string | undefined;
  /** Postal or zip code. */
  postcode?: string | undefined;
  /** Geographic coordinates: [longitude, latitude]. */
  coordinates?: [longitude: number, latitude: number] | undefined;
  /** Original raw payload from the geocoding provider. */
  raw?: unknown;
}

export interface PhotonFeatureProperties {
  osm_id?: number | undefined;
  osm_type?: string | undefined;
  osm_key?: string | undefined;
  osm_value?: string | undefined;
  name?: string | undefined;
  city?: string | undefined;
  district?: string | undefined;
  locality?: string | undefined;
  county?: string | undefined;
  state?: string | undefined;
  country?: string | undefined;
  countrycode?: string | undefined;
  postcode?: string | undefined;
  type?: string | undefined;
  extent?: [number, number, number, number] | undefined;
}

export interface PhotonFeature {
  type: "Feature";
  geometry: {
    coordinates: [number, number];
    type: "Point";
  };
  properties: PhotonFeatureProperties;
}

export interface PhotonResponse {
  type: "FeatureCollection";
  features: PhotonFeature[];
}

export type LocationInputValue = LocationOption | string | null;

export interface LocationInputProps
  extends
    Omit<
      ComponentProps<"input">,
      "value" | "defaultValue" | "onChange" | "size"
    >,
    VariantProps<typeof locationInputVariants> {
  /** Controlled value (LocationOption or formatted label string). */
  value?: LocationInputValue | undefined;
  /** Default uncontrolled value. */
  defaultValue?: LocationInputValue | undefined;
  /** Callback fired when a location option is selected or cleared. */
  onChange?: ((location: LocationOption | null) => void) | undefined;
  /** Callback fired on every raw keystroke in the search input. */
  onTextChange?: ((query: string) => void) | undefined;
  /** Pluggable async search fetcher. Defaults to OpenStreetMap Photon geocoder. */
  fetchLocations?:
    | ((query: string, signal?: AbortSignal) => Promise<LocationOption[]>)
    | undefined;
  /** Static or pre-filtered options. When provided, local search is performed. */
  options?: LocationOption[] | undefined;
  /** OpenStreetMap Photon layer filter. Defaults to "city". */
  layer?: ("city" | "country" | "all") | undefined;
  /** Debounce delay in ms before triggering fetch. Defaults to 300. */
  debounceMs?: number | undefined;
  /** Minimum character count before triggering search. Defaults to 2. */
  minQueryLength?: number | undefined;
  /** Whether to show a clear button when text is present. Defaults to true. */
  isClearable?: boolean | undefined;
  /** Explicit loading state override. */
  isLoading?: boolean | undefined;
  /** Error state boolean. */
  isError?: boolean | undefined;
  /** Custom message rendered when no search results match. */
  emptyMessage?: ReactNode | undefined;
  /** Additional container styling class. */
  containerClassName?: string | undefined;
  /** Custom leading icon. */
  leadingIcon?: ReactNode | undefined;
}

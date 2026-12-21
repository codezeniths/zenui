import type { ComponentProps, ReactNode } from "react";
import type { VariantProps } from "class-variance-authority";

import type { searchInputVariants } from "./search-input.variants";

/**
 * Standard search hit item displayed in the dropdown results list.
 */
export interface SearchResultItem {
  id: string | number;
  title: string;
  description?: string | undefined;
  category?: string | undefined;
  icon?: ReactNode | undefined;
  badge?: string | undefined;
  url?: string | undefined;
  metadata?: Record<string, unknown> | undefined;
}

/**
 * Search history record saved from previous searches.
 */
export interface SearchHistoryItem {
  id: string;
  query: string;
  timestamp?: number | undefined;
  category?: string | undefined;
}

export type SearchInputValue = string;

export interface SearchInputProps
  extends
    Omit<
      ComponentProps<"input">,
      "value" | "defaultValue" | "onChange" | "size" | "results"
    >,
    VariantProps<typeof searchInputVariants> {
  /** Controlled search query string. */
  value?: SearchInputValue | undefined;
  /** Initial uncontrolled search query. */
  defaultValue?: SearchInputValue | undefined;
  /** Callback fired whenever the text query changes. */
  onChange?: ((query: string) => void) | undefined;
  /** Callback fired when user submits search. */
  onSearch?: ((query: string) => void) | undefined;
  /** Callback fired when an item from search results is selected. */
  onSelectResult?: ((item: SearchResultItem) => void) | undefined;
  /** Callback fired when a suggestion or history term is selected. */
  onSelectSuggestion?: ((term: string) => void) | undefined;

  /** Suggested autocomplete keywords or phrases. */
  suggestions?: string[] | undefined;
  /** Active search results. */
  results?: SearchResultItem[] | undefined;
  /** Grouped results by category. */
  groupedResults?: Record<string, SearchResultItem[]> | undefined;

  /** Search history items shown when query is empty. */
  historyItems?: SearchHistoryItem[] | undefined;
  /** Callback to delete an individual history record. */
  onDeleteHistoryItem?: ((id: string) => void) | undefined;
  /** Callback to clear all search history. */
  onClearHistory?: (() => void) | undefined;

  /** Typo correction suggestion. */
  didYouMean?: string | undefined;
  /** Callback when user applies the typo suggestion. */
  onApplyDidYouMean?: ((suggestedTerm: string) => void) | undefined;

  /** Loading state flag. */
  isLoading?: boolean | undefined;
  /** Custom text displayed while searching. */
  loadingText?: string | undefined;
  /** Error state flag. */
  isError?: boolean | undefined;

  /** Show inline ghost suffix with Tab autocomplete. Defaults to true. */
  enableGhostAutocomplete?: boolean | undefined;
  /** Display recent search history dropdown on empty query. Defaults to true. */
  enableHistory?: boolean | undefined;
  /** Enable global keyboard shortcut to focus. Defaults to true. */
  enableShortcut?: boolean | undefined;
  /** Key character for shortcut. Defaults to "k". */
  shortcutKey?: string | undefined;
  /** Custom keyboard shortcut label override. */
  shortcutLabel?: ReactNode | undefined;

  /** Dropdown horizontal alignment relative to search bar. */
  dropdownAlign?: ("center" | "left" | "right") | undefined;
  /** Presentation behavior of the dropdown. Defaults to "floating". */
  behavior?: ("floating" | "inline") | undefined;

  /** Custom leading icon. */
  leadingIcon?: ReactNode | undefined;
  /** Custom filter popover trigger or action element. */
  filterTrigger?: ReactNode | undefined;
  /** Quick recommendation chips displayed in empty search state. */
  quickSuggestions?: string[] | undefined;
  /** Empty state message when query yields no results. */
  emptyMessage?: ReactNode | undefined;
  /** Container class name. */
  containerClassName?: string | undefined;
}

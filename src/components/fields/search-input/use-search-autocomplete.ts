"use client";

import {
  type ChangeEvent,
  type KeyboardEvent,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

import type { SearchHistoryItem, SearchResultItem } from "./types";

export interface UseSearchAutocompleteOptions {
  value?: string | undefined;
  defaultValue?: string | undefined;
  onChange?: ((query: string) => void) | undefined;
  onSearch?: ((query: string) => void) | undefined;
  onSelectResult?: ((item: SearchResultItem) => void) | undefined;
  onSelectSuggestion?: ((term: string) => void) | undefined;
  suggestions?: string[] | undefined;
  results?: SearchResultItem[] | undefined;
  historyItems?: SearchHistoryItem[] | undefined;
  debounceMs?: number | undefined;
  enableGhostAutocomplete?: boolean | undefined;
  enableShortcut?: boolean | undefined;
  shortcutKey?: string | undefined;
}

export function useSearchAutocomplete({
  value,
  defaultValue = "",
  onChange,
  onSearch,
  onSelectResult,
  onSelectSuggestion,
  suggestions = [],
  results = [],
  historyItems: controlledHistory,
  debounceMs = 250,
  enableGhostAutocomplete = true,
  enableShortcut = true,
  shortcutKey = "k",
}: UseSearchAutocompleteOptions = {}) {
  const [internalQuery, setInternalQuery] = useState(defaultValue);
  const query = value !== undefined ? value : internalQuery;

  const [debouncedQuery, setDebouncedQuery] = useState(query);
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const [queryWidth, setQueryWidth] = useState(0);

  const [internalHistory, setInternalHistory] = useState<SearchHistoryItem[]>([
    { id: "h1", query: "Keyboard navigation", category: "Accessibility" },
    { id: "h2", query: "Design tokens", category: "Styling" },
    { id: "h3", query: "TypeScript types", category: "API" },
  ]);

  const activeHistory = controlledHistory ?? internalHistory;

  const inputRef = useRef<HTMLInputElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const measureRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedQuery(query);
    }, debounceMs);
    return () => clearTimeout(timer);
  }, [query, debounceMs]);

  useEffect(() => {
    if (measureRef.current) {
      setQueryWidth(measureRef.current.getBoundingClientRect().width);
    }
  }, [query]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      if (containerRef.current && containerRef.current.contains(target)) {
        return;
      }
      if (
        target.closest?.(
          '[data-slot="popover-content"], [data-slot="search-input-dropdown"]',
        )
      ) {
        return;
      }
      setIsOpen(false);
      setActiveIndex(-1);
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    if (!enableShortcut) return;

    const handleGlobalKeyDown = (e: globalThis.KeyboardEvent) => {
      if (
        (e.metaKey || e.ctrlKey) &&
        e.key.toLowerCase() === shortcutKey.toLowerCase()
      ) {
        e.preventDefault();
        inputRef.current?.focus();
        setIsOpen(true);
      }
    };

    window.addEventListener("keydown", handleGlobalKeyDown);
    return () => window.removeEventListener("keydown", handleGlobalKeyDown);
  }, [enableShortcut, shortcutKey]);

  const topSuggestion = useMemo(() => {
    if (!enableGhostAutocomplete || !query.trim()) return "";
    const lowerQuery = query.toLowerCase();

    let match = suggestions.find(
      (s) =>
        s.toLowerCase().startsWith(lowerQuery) &&
        s.toLowerCase() !== lowerQuery,
    );

    if (!match && results.length > 0) {
      const hit = results.find(
        (r) =>
          r.title.toLowerCase().startsWith(lowerQuery) &&
          r.title.toLowerCase() !== lowerQuery,
      );
      if (hit) match = hit.title;
    }

    if (!match && activeHistory.length > 0) {
      const h = activeHistory.find(
        (item) =>
          item.query.toLowerCase().startsWith(lowerQuery) &&
          item.query.toLowerCase() !== lowerQuery,
      );
      if (h) match = h.query;
    }

    return match ?? "";
  }, [enableGhostAutocomplete, query, suggestions, results, activeHistory]);

  const inlineSuffix = useMemo(() => {
    if (!topSuggestion || !query) return "";
    if (topSuggestion.toLowerCase().startsWith(query.toLowerCase())) {
      return topSuggestion.slice(query.length);
    }
    return "";
  }, [topSuggestion, query]);

  const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    const nextVal = e.target.value;
    if (value === undefined) {
      setInternalQuery(nextVal);
    }
    onChange?.(nextVal);
    setIsOpen(true);
    setActiveIndex(-1);
  };

  const acceptSuggestion = useCallback(
    (termToAccept?: string) => {
      const target = termToAccept ?? topSuggestion;
      if (!target) return;

      if (value === undefined) {
        setInternalQuery(target);
      }
      onChange?.(target);
      onSelectSuggestion?.(target);
      setIsOpen(true);
    },
    [topSuggestion, value, onChange, onSelectSuggestion],
  );

  const handleClear = () => {
    if (value === undefined) {
      setInternalQuery("");
    }
    onChange?.("");
    setIsOpen(false);
    setActiveIndex(-1);
    inputRef.current?.focus();
  };

  const historySeqRef = useRef(0);
  const saveToHistory = useCallback((submittedQuery: string) => {
    const trimmed = submittedQuery.trim();
    if (!trimmed) return;

    setInternalHistory((prev) => {
      const filtered = prev.filter(
        (item) => item.query.toLowerCase() !== trimmed.toLowerCase(),
      );
      historySeqRef.current += 1;
      return [
        { id: `h-${Date.now()}-${historySeqRef.current}`, query: trimmed },
        ...filtered,
      ].slice(0, 10);
    });
  }, []);

  const deleteHistoryItem = (id: string) => {
    setInternalHistory((prev) => prev.filter((item) => item.id !== id));
  };

  const clearHistory = () => {
    setInternalHistory([]);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Tab" && topSuggestion && inlineSuffix) {
      e.preventDefault();
      acceptSuggestion(topSuggestion);
      return;
    }

    if (e.key === "ArrowRight" && topSuggestion && inlineSuffix) {
      const target = e.currentTarget;
      if (
        target.selectionStart === query.length &&
        target.selectionEnd === query.length
      ) {
        e.preventDefault();
        acceptSuggestion(topSuggestion);
        return;
      }
    }

    if (!isOpen) {
      if (e.key === "ArrowDown" || e.key === "ArrowUp") {
        e.preventDefault();
        setIsOpen(true);
      }
      return;
    }

    const isQueryEmpty = query.trim().length === 0;
    const currentListLength = isQueryEmpty
      ? activeHistory.length
      : results.length;

    if (e.key === "ArrowDown") {
      e.preventDefault();
      if (currentListLength > 0) {
        setActiveIndex((prev) => (prev < currentListLength - 1 ? prev + 1 : 0));
      }
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (currentListLength > 0) {
        setActiveIndex((prev) => (prev > 0 ? prev - 1 : currentListLength - 1));
      }
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (activeIndex >= 0) {
        if (isQueryEmpty && activeHistory[activeIndex]) {
          acceptSuggestion(activeHistory[activeIndex].query);
        } else if (!isQueryEmpty && results[activeIndex]) {
          onSelectResult?.(results[activeIndex]);
          setIsOpen(false);
        }
      } else {
        saveToHistory(query);
        onSearch?.(query);
      }
    } else if (e.key === "Escape") {
      e.preventDefault();
      setIsOpen(false);
      setActiveIndex(-1);
    }
  };

  return {
    query,
    debouncedQuery,
    isOpen,
    activeIndex,
    queryWidth,
    topSuggestion,
    inlineSuffix,
    activeHistory,
    inputRef,
    containerRef,
    measureRef,
    setIsOpen,
    setActiveIndex,
    handleInputChange,
    handleKeyDown,
    handleClear,
    acceptSuggestion,
    saveToHistory,
    deleteHistoryItem,
    clearHistory,
  };
}

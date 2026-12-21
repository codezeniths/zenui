"use client";

import {
  ArrowUpRight,
  Clock,
  History,
  Lightbulb,
  Loader2,
  Search,
  Trash2,
  X,
} from "lucide-react";
import { type Ref, useId } from "react";

import { Kbd, Text, Typography } from "#components/primitives/typography";
import {
  Popover,
  PopoverAnchor,
  PopoverContent,
} from "#components/overlay/popover";
import { Badge } from "#components/primitives/badge";
import { Button } from "#components/primitives/button";
import { cn } from "#lib/cn";
import { Input } from "#components/fields/input";
import { ScrollArea } from "#components/layout/scrollable";

import {
  searchDropdownVariants,
  searchInputVariants,
  searchItemVariants,
} from "./search-input.variants";
import type { SearchInputProps, SearchResultItem } from "./types";
import { useSearchAutocomplete } from "./use-search-autocomplete";

const sizeClasses: Record<"sm" | "md" | "lg", { text: string; kbd: string }> = {
  sm: { text: "text-xs", kbd: "text-xs px-1 py-0.5" },
  md: { text: "text-sm", kbd: "text-xs px-1.5 py-0.5" },
  lg: { text: "text-base", kbd: "text-xs px-2 py-0.5" },
};

/**
 * Autocomplete search bar with Tab ghost completion, recent history,
 * typo suggestion banners, and grouped results.
 */
export function SearchInput({
  ref,
  id,
  value,
  defaultValue = "",
  onChange,
  onSearch,
  onSelectResult,
  onSelectSuggestion,
  suggestions = [],
  results = [],
  groupedResults,
  historyItems,
  onDeleteHistoryItem,
  onClearHistory,
  didYouMean,
  onApplyDidYouMean,
  isLoading = false,
  loadingText = "Searching...",
  isError = false,
  enableGhostAutocomplete = true,
  enableHistory = true,
  enableShortcut = true,
  shortcutKey = "k",
  shortcutLabel,
  dropdownAlign = "center",
  behavior = "floating",
  leadingIcon,
  filterTrigger,
  quickSuggestions = ["Accessibility", "Design tokens", "TypeScript"],
  emptyMessage,
  placeholder = "Search resources, commands, tags...",
  size = "md",
  shape = "rounded",
  variant = "default",
  className,
  containerClassName,
  disabled = false,
  ...props
}: SearchInputProps & { ref?: Ref<HTMLInputElement> }) {
  const generatedId = useId();
  const inputId = id || `search-${generatedId}`;
  const resolvedSize: "sm" | "md" | "lg" = size ?? "md";
  const sizeConfig = sizeClasses[resolvedSize];

  const {
    query,
    isOpen,
    activeIndex,
    queryWidth,
    inlineSuffix,
    activeHistory,
    inputRef,
    containerRef,
    measureRef,
    setIsOpen,
    handleInputChange,
    handleKeyDown,
    handleClear,
    acceptSuggestion,
    deleteHistoryItem,
    clearHistory,
  } = useSearchAutocomplete({
    value,
    defaultValue,
    onChange,
    onSearch,
    onSelectResult,
    onSelectSuggestion,
    suggestions,
    results,
    historyItems,
    enableGhostAutocomplete,
    enableShortcut,
    shortcutKey,
  });

  const isQueryEmpty = query.trim().length === 0;
  const showDropdown = Boolean(
    isOpen &&
    !disabled &&
    (isQueryEmpty
      ? enableHistory
      : results.length > 0 ||
        Boolean(groupedResults) ||
        isLoading ||
        Boolean(didYouMean)),
  );

  const dropdownContent = (
    <ScrollArea className="zen-search-scroll w-full">
      <div className="space-y-3 p-1">
        {isQueryEmpty ? (
          <div className="space-y-2">
            <div className="border-line flex items-center justify-between border-b px-2 pb-1.5">
              <div className="text-popover-foreground-muted flex items-center gap-1.5">
                <History
                  aria-hidden="true"
                  className="text-primary-ink size-3.5"
                />
                <Typography
                  as="span"
                  className="text-popover-foreground-muted text-xs font-bold tracking-widest uppercase"
                >
                  Recent Searches ({activeHistory.length})
                </Typography>
              </div>

              {activeHistory.length > 0 && (
                <Button
                  type="button"
                  variant="ghost"
                  size="xs"
                  onClick={() => {
                    clearHistory();
                    onClearHistory?.();
                  }}
                  className="text-popover-foreground-muted hover:text-destructive-ink h-auto gap-1 p-0.5 text-xs"
                >
                  <Trash2 aria-hidden="true" className="size-3" />
                  <Typography as="span">Clear all</Typography>
                </Button>
              )}
            </div>

            {activeHistory.length === 0 ? (
              <div className="flex flex-col items-center px-4 py-6 text-center">
                <History
                  aria-hidden="true"
                  className="text-foreground-subtle mb-2 size-6"
                />
                <Typography
                  as="p"
                  className="text-popover-foreground text-xs font-medium"
                >
                  No recent searches
                </Typography>
                <Typography
                  as="p"
                  className="text-popover-foreground-muted mt-0.5 text-xs"
                >
                  Type keywords or press Tab to autocomplete suggestions.
                </Typography>
              </div>
            ) : (
              <div
                role="listbox"
                aria-label="Recent searches"
                className="space-y-0.5"
              >
                {activeHistory.map((item, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <div
                      key={item.id}
                      className={cn(
                        searchItemVariants({ isActive, isHistory: true }),
                      )}
                    >
                      <Button
                        variant="unstyled"
                        size="unstyled"
                        type="button"
                        role="option"
                        aria-selected={isActive}
                        data-active={isActive ? "true" : undefined}
                        onClick={() => acceptSuggestion(item.query)}
                        className="flex min-w-0 flex-1 items-center justify-start gap-2 pr-2 text-left"
                      >
                        <Clock
                          aria-hidden="true"
                          className="text-foreground-subtle group-hover/item:text-primary-ink size-3.5 shrink-0 transition-colors"
                        />
                        <Typography
                          as="span"
                          className="text-popover-foreground truncate text-xs"
                        >
                          {item.query}
                        </Typography>
                        {item.category && (
                          <Badge
                            variant="outline"
                            size="sm"
                            className="px-1.5 py-0 text-xs"
                          >
                            {item.category}
                          </Badge>
                        )}
                      </Button>
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon-xs"
                        onClick={(e) => {
                          e.stopPropagation();
                          deleteHistoryItem(item.id);
                          onDeleteHistoryItem?.(item.id);
                        }}
                        aria-label={`Remove ${item.query} from history`}
                        className="text-foreground-subtle hover:text-destructive-ink size-5 opacity-0 transition-opacity group-hover/item:opacity-100 focus-visible:opacity-100"
                      >
                        <X aria-hidden="true" className="size-3" />
                      </Button>
                    </div>
                  );
                })}
              </div>
            )}

            {quickSuggestions.length > 0 && (
              <div className="border-line border-t px-2 pt-2">
                <Typography
                  as="span"
                  className="text-foreground-subtle mb-1.5 block text-xs font-bold tracking-wider uppercase"
                >
                  Trending Searches
                </Typography>
                <div className="flex flex-wrap gap-1.5">
                  {quickSuggestions.map((tag) => (
                    <Button
                      key={tag}
                      variant="outline"
                      size="xs"
                      type="button"
                      onClick={() => acceptSuggestion(tag)}
                    >
                      {tag}
                    </Button>
                  ))}
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="space-y-2">
            {didYouMean && (
              <Button
                variant="unstyled"
                size="unstyled"
                type="button"
                onClick={() => {
                  onApplyDidYouMean?.(didYouMean);
                  acceptSuggestion(didYouMean);
                }}
                className="border-control bg-warning-subtle hover:bg-section flex w-full cursor-pointer items-center justify-between rounded-lg border p-2 text-left transition-colors"
              >
                <div className="flex min-w-0 items-center gap-2">
                  <Lightbulb
                    aria-hidden="true"
                    className="text-warning-ink size-4 shrink-0"
                  />
                  <Typography
                    as="span"
                    className="text-warning-ink truncate text-xs"
                  >
                    Did you mean{" "}
                    <Typography
                      as="span"
                      className="text-primary-ink font-semibold underline"
                    >
                      {didYouMean}
                    </Typography>
                    ?
                  </Typography>
                </div>
                <Badge
                  variant="tint"
                  color="warning"
                  size="sm"
                  className="shrink-0"
                >
                  Apply
                </Badge>
              </Button>
            )}

            {isLoading && results.length === 0 && !groupedResults && (
              <div className="flex flex-col items-center justify-center gap-2 px-4 py-6">
                <Loader2
                  aria-hidden="true"
                  className="text-primary-ink size-5 animate-spin"
                />
                <Typography
                  as="span"
                  className="text-popover-foreground-muted text-xs"
                >
                  {loadingText}
                </Typography>
              </div>
            )}

            {groupedResults &&
              Object.entries(groupedResults).map(([category, items]) => (
                <div key={category} className="space-y-1">
                  <Typography
                    as="span"
                    className="text-foreground-subtle block px-2 text-xs font-bold tracking-wider uppercase"
                  >
                    {category} ({items.length})
                  </Typography>
                  <div
                    role="listbox"
                    aria-label={category}
                    className="space-y-0.5"
                  >
                    {items.map((item) =>
                      renderResultItem(item, false, onSelectResult, setIsOpen),
                    )}
                  </div>
                </div>
              ))}

            {!groupedResults && results.length > 0 && (
              <div className="space-y-1">
                <div className="border-line flex items-center justify-between border-b px-2 pb-1">
                  <Typography
                    as="span"
                    className="text-popover-foreground-muted text-xs font-bold tracking-widest uppercase"
                  >
                    Top Results ({results.length})
                  </Typography>
                </div>
                <div
                  role="listbox"
                  aria-label="Search results"
                  className="space-y-0.5"
                >
                  {results.map((item, idx) =>
                    renderResultItem(
                      item,
                      idx === activeIndex,
                      onSelectResult,
                      setIsOpen,
                    ),
                  )}
                </div>
              </div>
            )}

            {!isLoading &&
              results.length === 0 &&
              (!groupedResults || Object.keys(groupedResults).length === 0) && (
                <div className="px-4 py-6 text-center">
                  <Typography
                    as="p"
                    className="text-popover-foreground text-xs font-medium"
                  >
                    No results found for &ldquo;{query}&rdquo;
                  </Typography>
                  <Typography
                    as="p"
                    className="text-popover-foreground-muted mt-0.5 text-xs"
                  >
                    {emptyMessage ??
                      "Try adjusting your search terms or selecting a different filter."}
                  </Typography>
                </div>
              )}
          </div>
        )}
      </div>
    </ScrollArea>
  );

  return (
    <Popover open={showDropdown} onOpenChange={setIsOpen}>
      <PopoverAnchor asChild>
        <div
          ref={containerRef}
          data-slot="search-input-root"
          className={cn("relative w-full flex-1", containerClassName)}
        >
          <div
            data-slot="search-input-container"
            data-variant={variant}
            data-invalid={isError ? "true" : undefined}
            className={cn(
              searchInputVariants({ size, shape, variant }),
              isError &&
                "border-destructive focus-within:border-destructive focus-within:ring-destructive",
              disabled && "pointer-events-none cursor-not-allowed opacity-50",
            )}
          >
            {leadingIcon ?? (
              <Search
                aria-hidden="true"
                className="text-foreground-muted group-focus-within/search:text-primary-ink size-4 shrink-0 transition-colors"
              />
            )}

            <div className="relative flex h-full min-w-0 flex-1 items-center">
              <Text
                ref={measureRef}
                aria-hidden="true"
                className={cn(
                  "pointer-events-none invisible absolute top-0 left-0 m-0 border-0 p-0 font-sans font-normal whitespace-pre outline-none select-none",
                  sizeConfig.text,
                )}
              >
                {query}
              </Text>

              <Input
                ref={(node) => {
                  inputRef.current = node;
                  if (typeof ref === "function") {
                    ref(node);
                  } else if (ref) {
                    ref.current = node;
                  }
                }}
                id={inputId}
                type="text"
                role="combobox"
                variant="flush"
                aria-expanded={showDropdown}
                aria-autocomplete="list"
                value={query}
                onChange={handleInputChange}
                onFocus={() => setIsOpen(true)}
                onKeyDown={handleKeyDown}
                placeholder={placeholder}
                disabled={disabled}
                autoComplete="off"
                className={cn(
                  "z-raised text-foreground relative h-full flex-1 rounded-none border-0 bg-transparent px-0 font-sans font-normal focus-visible:border-0 focus-visible:ring-0",
                  sizeConfig.text,
                  className,
                )}
                {...props}
              />

              {enableGhostAutocomplete && inlineSuffix && query && (
                <div
                  style={{ left: `${queryWidth}px` }}
                  className="z-surface pointer-events-none absolute inset-y-0 flex items-center pl-0.5 whitespace-nowrap"
                >
                  <Typography
                    as="span"
                    className={cn(
                      "text-foreground-subtle inline-flex items-center font-sans font-normal whitespace-pre select-none",
                      sizeConfig.text,
                    )}
                  >
                    {inlineSuffix}
                  </Typography>
                  <Kbd
                    className={cn(
                      "border-control bg-primary-subtle text-primary-ink ml-1.5 inline-flex items-center self-center rounded border font-mono font-semibold select-none",
                      sizeConfig.kbd,
                    )}
                  >
                    Tab
                  </Kbd>
                </div>
              )}
            </div>

            <div className="flex shrink-0 items-center gap-1.5">
              {isLoading && (
                <Loader2
                  aria-hidden="true"
                  className="text-primary-ink size-3.5 shrink-0 animate-spin"
                />
              )}

              {query && !disabled && (
                <Button
                  type="button"
                  variant="ghost"
                  size="icon-xs"
                  onClick={handleClear}
                  aria-label="Clear search query"
                  className="text-foreground-subtle hover:text-foreground size-6"
                >
                  <X aria-hidden="true" className="size-3.5" />
                </Button>
              )}

              {filterTrigger}

              {enableShortcut && !query && (
                <Kbd className="border-line bg-inset text-foreground-subtle shrink-0 rounded border px-1.5 py-0.5 font-mono text-xs select-none">
                  {shortcutLabel ?? "⌘K"}
                </Kbd>
              )}
            </div>
          </div>

          {showDropdown && behavior === "inline" && (
            <div
              data-slot="search-input-dropdown"
              className={cn(
                searchDropdownVariants({
                  behavior: "inline",
                  align: dropdownAlign,
                }),
              )}
            >
              {dropdownContent}
            </div>
          )}
        </div>
      </PopoverAnchor>

      {showDropdown && behavior === "floating" && (
        <PopoverContent
          data-slot="search-input-dropdown"
          align={
            dropdownAlign === "left"
              ? "start"
              : dropdownAlign === "right"
                ? "end"
                : "center"
          }
          side="bottom"
          sideOffset={8}
          portal={true}
          aria-label="Search suggestions"
          onOpenAutoFocus={(e) => e.preventDefault()}
          className={cn(
            searchDropdownVariants({
              behavior: "floating",
              align: dropdownAlign,
            }),
          )}
        >
          {dropdownContent}
        </PopoverContent>
      )}
    </Popover>
  );
}

function renderResultItem(
  item: SearchResultItem,
  isActive: boolean,
  onSelectResult?: (item: SearchResultItem) => void,
  setIsOpen?: (open: boolean) => void,
) {
  return (
    <Button
      key={item.id}
      variant="unstyled"
      size="unstyled"
      type="button"
      role="option"
      aria-selected={isActive}
      data-active={isActive ? "true" : undefined}
      onClick={() => {
        onSelectResult?.(item);
        setIsOpen?.(false);
      }}
      className={cn(searchItemVariants({ isActive }))}
    >
      <div className="flex min-w-0 items-center gap-2.5 pr-2">
        {item.icon ?? (
          <Search
            aria-hidden="true"
            className="text-foreground-subtle group-hover/item:text-primary-ink size-3.5 shrink-0 transition-colors"
          />
        )}
        <div className="flex min-w-0 flex-col">
          <div className="flex items-center gap-1.5">
            <Typography
              as="span"
              className="text-popover-foreground truncate text-xs font-medium"
            >
              {item.title}
            </Typography>
            {item.badge && (
              <Badge
                variant="outline"
                size="sm"
                className="shrink-0 px-1.5 py-0 text-xs"
              >
                {item.badge}
              </Badge>
            )}
          </div>
          {item.description && (
            <Typography
              as="span"
              className="text-popover-foreground-muted truncate text-xs"
            >
              {item.description}
            </Typography>
          )}
        </div>
      </div>
      <ArrowUpRight
        aria-hidden="true"
        className="text-foreground-subtle size-3 shrink-0 opacity-0 transition-opacity group-hover/item:opacity-100"
      />
    </Button>
  );
}

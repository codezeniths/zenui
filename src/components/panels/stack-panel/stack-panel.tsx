"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { createContext, useContext, useState } from "react";

import { Button } from "#components/primitives/button";
import { cn } from "#lib/cn";
import { Typography } from "#components/primitives/typography";

import type {
  StackPanelHeaderProps,
  StackPanelPageProps,
  StackPanelProps,
  StackPanelRowProps,
} from "./types";
import {
  stackPanelRowVariants,
  stackPanelVariants,
} from "./stack-panel.variants";

interface StackPanelContextValue {
  activePage: string;
  history: string[];
  pushPage: (pageId: string) => void;
  popPage: () => void;
}

const StackPanelContext = createContext<StackPanelContextValue | null>(null);

export function useStackPanel(): StackPanelContextValue {
  const context = useContext(StackPanelContext);
  if (!context) {
    throw new Error(
      "StackPanel subcomponents must be used inside a StackPanel",
    );
  }
  return context;
}

export function StackPanel({
  initialPage = "root",
  activePage: controlledPage,
  onPageChange,
  className,
  children,
}: StackPanelProps) {
  const [history, setHistory] = useState<string[]>([initialPage]);
  const activePage =
    controlledPage ?? history[history.length - 1] ?? initialPage;

  const pushPage = (pageId: string) => {
    setHistory((prev) => [...prev, pageId]);
    onPageChange?.(pageId);
  };

  const popPage = () => {
    if (history.length > 1) {
      const nextHistory = history.slice(0, -1);
      setHistory(nextHistory);
      const newActive = nextHistory[nextHistory.length - 1];
      if (newActive) onPageChange?.(newActive);
    }
  };

  return (
    <StackPanelContext.Provider
      value={{ activePage, history, pushPage, popPage }}
    >
      <div
        data-slot="stack-panel"
        data-active-page={activePage}
        className={cn(stackPanelVariants(), className)}
      >
        {children}
      </div>
    </StackPanelContext.Provider>
  );
}

export function StackPanelPage({
  id,
  className,
  children,
}: StackPanelPageProps) {
  const { activePage } = useStackPanel();

  if (activePage !== id) {
    return null;
  }

  return (
    <div
      data-slot="stack-panel-page"
      data-page-id={id}
      className={cn("flex w-full flex-col", className)}
    >
      {children}
    </div>
  );
}

export function StackPanelHeader({
  title,
  onBack,
  className,
}: StackPanelHeaderProps) {
  const { history, popPage } = useStackPanel();
  const canGoBack = history.length > 1;

  const handleBack = () => {
    if (onBack) {
      onBack();
    } else {
      popPage();
    }
  };

  return (
    <div
      data-slot="stack-panel-header"
      className={cn(
        "border-line bg-inset flex items-center gap-2 border-b p-3",
        className,
      )}
    >
      {canGoBack && (
        <Button
          variant="unstyled"
          size="unstyled"
          type="button"
          onClick={handleBack}
          aria-label="Back"
          className="hover:bg-highlight text-foreground-muted hover:text-foreground-emphasis flex size-7 cursor-pointer items-center justify-center rounded-md transition-colors"
        >
          <ChevronLeft aria-hidden="true" className="size-4" />
        </Button>
      )}
      <Typography
        variant="label"
        className="text-foreground-emphasis font-semibold"
      >
        {title}
      </Typography>
    </div>
  );
}

export function StackPanelRow({
  label,
  detail,
  to,
  trailing,
  onClick,
  className,
}: StackPanelRowProps) {
  const { pushPage } = useStackPanel();

  const handleClick = () => {
    onClick?.();
    if (to) {
      pushPage(to);
    }
  };

  return (
    <Button
      variant="unstyled"
      size="unstyled"
      type="button"
      data-slot="stack-panel-row"
      onClick={handleClick}
      className={cn(stackPanelRowVariants(), className)}
    >
      <Typography<"span">
        as="span"
        className="text-card-foreground font-sans text-sm"
      >
        {label}
      </Typography>
      <div className="text-card-foreground-muted flex items-center gap-2">
        {detail && (
          <Typography<"span">
            as="span"
            className="text-card-foreground-muted text-xs"
          >
            {detail}
          </Typography>
        )}
        {trailing}
        {to && (
          <ChevronRight aria-hidden="true" className="size-4 opacity-50" />
        )}
      </div>
    </Button>
  );
}

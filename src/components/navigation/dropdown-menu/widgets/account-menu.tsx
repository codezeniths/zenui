"use client";

import { Check, ChevronsUpDown, LogOut, Settings } from "lucide-react";

import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "#components/primitives/avatar";
import { Button } from "#components/primitives/button";
import { cn } from "#lib/cn";
import { Typography } from "#components/primitives/typography";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "../index";

export interface AccountItem {
  id: string;
  name: string;
  email: string;
  role?: string | undefined;
  avatarUrl?: string | undefined;
}

export interface AccountMenuProps {
  accounts: AccountItem[];
  currentAccountId?: string | undefined;
  onSelectAccount?: ((account: AccountItem) => void) | undefined;
  onManageAccount?: (() => void) | undefined;
  onSignOut?: (() => void) | undefined;
  menuLabel?: string | undefined;
  manageLabel?: string | undefined;
  signOutLabel?: string | undefined;
  open?: boolean | undefined;
  defaultOpen?: boolean | undefined;
  onOpenChange?: ((open: boolean) => void) | undefined;
  portal?: boolean | undefined;
  className?: string | undefined;
}

export function AccountMenu({
  accounts,
  currentAccountId,
  onSelectAccount,
  onManageAccount,
  onSignOut,
  menuLabel = "Switch Workspace",
  manageLabel = "Workspace Settings",
  signOutLabel = "Sign Out",
  open,
  defaultOpen,
  onOpenChange,
  portal = true,
  className,
}: AccountMenuProps) {
  const current =
    accounts.find((a) => a.id === currentAccountId) ?? accounts[0];

  return (
    <div data-slot="account-menu" className={cn("inline-block", className)}>
      <DropdownMenu
        open={open}
        defaultOpen={defaultOpen}
        onOpenChange={onOpenChange}
      >
        <DropdownMenuTrigger asChild>
          <Button
            variant="unstyled"
            size="unstyled"
            type="button"
            className="border-line bg-card text-card-foreground hover:bg-highlight focus-visible:outline-halo flex cursor-pointer items-center gap-2.5 rounded-xl border p-1.5 pr-3 text-left transition-colors focus-visible:outline-2"
          >
            <Avatar size="md" shape="square" className="rounded-lg">
              {current?.avatarUrl && (
                <AvatarImage src={current.avatarUrl} alt={current.name} />
              )}
              <AvatarFallback className="bg-primary-subtle text-primary-ink border-primary-muted rounded-lg text-xs font-semibold">
                {current?.name.charAt(0) || "U"}
              </AvatarFallback>
            </Avatar>
            <div className="flex flex-col">
              <Typography
                as="span"
                className="text-card-foreground font-sans text-xs leading-tight font-semibold"
              >
                {current?.name ?? ""}
              </Typography>
              <Typography
                as="span"
                className="text-card-foreground-muted text-fineprint font-mono leading-tight"
              >
                {current?.email ?? ""}
              </Typography>
            </div>
            <ChevronsUpDown
              aria-hidden="true"
              className="text-card-foreground-muted ml-1 size-3.5"
            />
          </Button>
        </DropdownMenuTrigger>

        <DropdownMenuContent
          portal={portal}
          className="w-64 p-1.5"
          align="start"
        >
          <DropdownMenuLabel className="text-popover-foreground-muted px-2 text-xs font-normal">
            {menuLabel}
          </DropdownMenuLabel>

          {accounts.map((acc) => {
            const isSelected = acc.id === current?.id;
            return (
              <DropdownMenuItem
                key={acc.id}
                onSelect={() => onSelectAccount?.(acc)}
                className="flex items-center justify-between rounded-lg px-2 py-2"
              >
                <div className="flex items-center gap-2">
                  <Avatar size="sm" shape="square" className="rounded-md">
                    {acc.avatarUrl && (
                      <AvatarImage src={acc.avatarUrl} alt={acc.name} />
                    )}
                    <AvatarFallback className="bg-popover-inset text-popover-foreground border-line text-fineprint rounded-md font-semibold">
                      {acc.name.charAt(0) || "U"}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex flex-col">
                    <Typography
                      as="span"
                      className="text-popover-foreground font-sans text-xs font-medium"
                    >
                      {acc.name}
                    </Typography>
                    <Typography
                      as="span"
                      className="text-popover-foreground-muted text-fineprint"
                    >
                      {acc.role ?? "Member"}
                    </Typography>
                  </div>
                </div>
                {isSelected && (
                  <Check
                    aria-hidden="true"
                    className="text-primary-ink size-4"
                  />
                )}
              </DropdownMenuItem>
            );
          })}

          <DropdownMenuSeparator />

          <DropdownMenuItem
            onSelect={() => onManageAccount?.()}
            className="flex items-center gap-2 px-2 py-2"
          >
            <Settings
              aria-hidden="true"
              className="text-popover-foreground-muted size-4"
            />
            <Typography as="span">{manageLabel}</Typography>
          </DropdownMenuItem>

          <DropdownMenuItem
            onSelect={() => onSignOut?.()}
            className="text-destructive-ink hover:bg-destructive-subtle hover:text-destructive-ink focus:bg-destructive-subtle focus:text-destructive-ink flex items-center gap-2 px-2 py-2"
          >
            <LogOut aria-hidden="true" className="size-4" />
            <Typography as="span">{signOutLabel}</Typography>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}

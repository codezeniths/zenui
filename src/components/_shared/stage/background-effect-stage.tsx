import type { ReactNode } from "react";

import {
  Badge,
  BADGE_DOT_COLORS,
  type BadgeColor,
} from "#components/primitives/badge";
import { cn, COLOR_FAMILIES, type ColorRole } from "#lib/cn";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from "#components/controls/select";
import { Tabs, TabsList, TabsTrigger } from "#components/navigation/tabs";
import { Button } from "#components/primitives/button";
import { Separator } from "#components/primitives/separator";
import { Typography } from "#components/primitives/typography";

export const BACKGROUND_STAGE_PARAMETERS = {
  layout: "fullscreen" as const,
};

const BRAND_ROLES: readonly ColorRole[] = ["primary", "secondary"];
const STATUS_ROLES: readonly ColorRole[] = [
  "success",
  "warning",
  "info",
  "destructive",
];
const HUE_ROLES: readonly ColorRole[] = COLOR_FAMILIES.filter(
  (role) => !BRAND_ROLES.includes(role) && !STATUS_ROLES.includes(role),
);

const NEUTRAL_DOT_CLASSES: Record<string, string> = {
  default: "bg-control",
  subtle: "bg-line",
  muted: "bg-foreground-muted",
  neutral: "bg-foreground-muted",
  current: "bg-foreground",
  foreground: "bg-foreground-emphasis",
};

function formatOptionLabel(value: string): string {
  return value
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

function isColorRole(value: string): value is ColorRole {
  return (COLOR_FAMILIES as readonly string[]).includes(value);
}

export function resolveBadgeColor(value?: string): BadgeColor {
  if (value && isColorRole(value)) {
    return value;
  }
  return "neutral";
}

const ROLE_PRIMARY_BUTTON_CLASSES: Record<ColorRole, string> = {
  primary:
    "bg-primary text-primary-foreground border-primary hover:bg-primary-emphasis active:bg-primary-emphasis",
  secondary:
    "bg-secondary text-secondary-foreground border-line hover:bg-secondary-emphasis active:bg-secondary-emphasis",
  success:
    "bg-success text-success-foreground border-success hover:bg-success-emphasis active:bg-success-emphasis",
  warning:
    "bg-warning text-warning-foreground border-warning hover:bg-warning-emphasis active:bg-warning-emphasis",
  info: "bg-info text-info-foreground border-info hover:bg-info-emphasis active:bg-info-emphasis",
  destructive:
    "bg-destructive text-destructive-foreground border-destructive hover:bg-destructive-emphasis active:bg-destructive-emphasis",
  rose: "bg-rose text-rose-foreground border-rose hover:bg-rose-emphasis active:bg-rose-emphasis",
  orange:
    "bg-orange text-orange-foreground border-orange hover:bg-orange-emphasis active:bg-orange-emphasis",
  amber:
    "bg-amber text-amber-foreground border-amber hover:bg-amber-emphasis active:bg-amber-emphasis",
  gold: "bg-gold text-gold-foreground border-gold hover:bg-gold-emphasis active:bg-gold-emphasis",
  olive:
    "bg-olive text-olive-foreground border-olive hover:bg-olive-emphasis active:bg-olive-emphasis",
  emerald:
    "bg-emerald text-emerald-foreground border-emerald hover:bg-emerald-emphasis active:bg-emerald-emphasis",
  teal: "bg-teal text-teal-foreground border-teal hover:bg-teal-emphasis active:bg-teal-emphasis",
  cyan: "bg-cyan text-cyan-foreground border-cyan hover:bg-cyan-emphasis active:bg-cyan-emphasis",
  indigo:
    "bg-indigo text-indigo-foreground border-indigo hover:bg-indigo-emphasis active:bg-indigo-emphasis",
  violet:
    "bg-violet text-violet-foreground border-violet hover:bg-violet-emphasis active:bg-violet-emphasis",
  fuchsia:
    "bg-fuchsia text-fuchsia-foreground border-fuchsia hover:bg-fuchsia-emphasis active:bg-fuchsia-emphasis",
};

const ROLE_OUTLINE_BUTTON_CLASSES: Record<ColorRole, string> = {
  primary:
    "border-line bg-transparent text-foreground hover:bg-highlight active:bg-highlight",
  secondary:
    "border-secondary-muted bg-transparent text-secondary-ink hover:bg-secondary-subtle active:bg-secondary-muted",
  success:
    "border-success-muted bg-transparent text-success-ink hover:bg-success-subtle active:bg-success-muted",
  warning:
    "border-warning-muted bg-transparent text-warning-ink hover:bg-warning-subtle active:bg-warning-muted",
  info: "border-info-muted bg-transparent text-info-ink hover:bg-info-subtle active:bg-info-muted",
  destructive:
    "border-destructive-muted bg-transparent text-destructive-ink hover:bg-destructive-subtle active:bg-destructive-muted",
  rose: "border-rose-muted bg-transparent text-rose-ink hover:bg-rose-subtle active:bg-rose-muted",
  orange:
    "border-orange-muted bg-transparent text-orange-ink hover:bg-orange-subtle active:bg-orange-muted",
  amber:
    "border-amber-muted bg-transparent text-amber-ink hover:bg-amber-subtle active:bg-amber-muted",
  gold: "border-gold-muted bg-transparent text-gold-ink hover:bg-gold-subtle active:bg-gold-muted",
  olive:
    "border-olive-muted bg-transparent text-olive-ink hover:bg-olive-subtle active:bg-olive-muted",
  emerald:
    "border-emerald-muted bg-transparent text-emerald-ink hover:bg-emerald-subtle active:bg-emerald-muted",
  teal: "border-teal-muted bg-transparent text-teal-ink hover:bg-teal-subtle active:bg-teal-muted",
  cyan: "border-cyan-muted bg-transparent text-cyan-ink hover:bg-cyan-subtle active:bg-cyan-muted",
  indigo:
    "border-indigo-muted bg-transparent text-indigo-ink hover:bg-indigo-subtle active:bg-indigo-muted",
  violet:
    "border-violet-muted bg-transparent text-violet-ink hover:bg-violet-subtle active:bg-violet-muted",
  fuchsia:
    "border-fuchsia-muted bg-transparent text-fuchsia-ink hover:bg-fuchsia-subtle active:bg-fuchsia-muted",
};

/** Returns semantic Button class overrides matching any canonical ColorRole. */
export function getBackgroundHeroButtonClasses(role?: string): {
  primary?: string;
  outline?: string;
} {
  if (!role || !isColorRole(role)) return {};
  return {
    primary: ROLE_PRIMARY_BUTTON_CLASSES[role],
    outline: ROLE_OUTLINE_BUTTON_CLASSES[role],
  };
}

export interface BackgroundEffectTabOption<T extends string = string> {
  value: T;
  label: string;
}

export interface BackgroundEffectTabsProps<T extends string = string> {
  label: string;
  value: T;
  options: readonly BackgroundEffectTabOption<T>[];
  onValueChange: (value: T) => void;
  className?: string;
}

/**
 * Compact, tightly hugged tab selector built on Tabs with uniform height,
 * crisp active pill state, and full keyboard arrow-key navigation.
 */
export function BackgroundEffectTabs<T extends string>({
  label,
  value,
  options,
  onValueChange,
  className,
}: BackgroundEffectTabsProps<T>) {
  return (
    <div
      data-slot="bg-effect-tabs"
      className={cn("flex w-fit max-w-full shrink-0 flex-col gap-1", className)}
    >
      <Typography
        as="span"
        variant="fineprint"
        className="text-foreground-subtle px-0.5 leading-none font-medium tracking-wider uppercase"
      >
        {label}
      </Typography>
      <Tabs
        value={value}
        variant="pills"
        size="sm"
        onValueChange={(next) => onValueChange(next as T)}
        className="w-fit max-w-full gap-0"
      >
        <TabsList
          aria-label={label}
          className="border-line bg-section-inset inline-flex h-8 w-fit max-w-full flex-wrap items-center gap-0.5 rounded-lg border p-0.5 sm:flex-nowrap"
        >
          {options.map((option) => (
            <TabsTrigger
              key={option.value}
              value={option.value}
              className="text-foreground-muted hover:text-foreground-emphasis data-[state=active]:border-line data-[state=active]:bg-card data-[state=active]:text-card-foreground text-caption h-full rounded-md border border-transparent px-2.5 leading-none font-medium transition-colors"
            >
              {option.label}
            </TabsTrigger>
          ))}
        </TabsList>
      </Tabs>
    </div>
  );
}

export interface BackgroundEffectRoleSelectProps<T extends string = string> {
  label?: string;
  value: T;
  neutrals?: readonly T[];
  onValueChange: (value: T) => void;
  className?: string;
}

function RoleSwatch({ value }: { value: string }) {
  const dotClass = isColorRole(value)
    ? BADGE_DOT_COLORS[value]
    : (NEUTRAL_DOT_CLASSES[value] ?? "bg-control");
  return (
    <span
      aria-hidden="true"
      className={cn("inline-block size-2 shrink-0 rounded-full", dotClass)}
    />
  );
}

/**
 * Accessible Select dropdown covering optional neutral presets plus
 * all 17 canonical ColorRole entries imported from `#lib/cn`.
 */
export function BackgroundEffectRoleSelect<T extends string>({
  label = "Color role",
  value,
  neutrals = [],
  onValueChange,
  className,
}: BackgroundEffectRoleSelectProps<T>) {
  return (
    <div
      data-slot="bg-effect-role-select"
      className={cn("flex w-fit shrink-0 flex-col gap-1", className)}
    >
      <Typography
        as="span"
        variant="fineprint"
        className="text-foreground-subtle px-0.5 leading-none font-medium tracking-wider uppercase"
      >
        {label}
      </Typography>
      <Select value={value} onValueChange={(next) => onValueChange(next as T)}>
        <SelectTrigger
          aria-label={label}
          size="sm"
          className="border-line bg-card text-card-foreground hover:border-control h-8 w-36 rounded-lg px-2.5"
        >
          <SelectValue placeholder={formatOptionLabel(value)}>
            <span className="flex items-center gap-2">
              <RoleSwatch value={value} />
              <Typography
                as="span"
                variant="caption"
                className="text-foreground-emphasis truncate font-medium"
              >
                {formatOptionLabel(value)}
              </Typography>
            </span>
          </SelectValue>
        </SelectTrigger>
        <SelectContent className="min-w-44">
          {neutrals.length > 0 ? (
            <>
              <SelectGroup>
                <SelectLabel>Neutral</SelectLabel>
                {neutrals.map((neutral) => (
                  <SelectItem key={neutral} value={neutral}>
                    <span className="flex items-center gap-2">
                      <RoleSwatch value={neutral} />
                      <Typography as="span" variant="caption">
                        {formatOptionLabel(neutral)}
                      </Typography>
                    </span>
                  </SelectItem>
                ))}
              </SelectGroup>
              <SelectSeparator />
            </>
          ) : null}
          <SelectGroup>
            <SelectLabel>Brand</SelectLabel>
            {BRAND_ROLES.map((role) => (
              <SelectItem key={role} value={role}>
                <span className="flex items-center gap-2">
                  <RoleSwatch value={role} />
                  <Typography as="span" variant="caption">
                    {formatOptionLabel(role)}
                  </Typography>
                </span>
              </SelectItem>
            ))}
          </SelectGroup>
          <SelectSeparator />
          <SelectGroup>
            <SelectLabel>Status</SelectLabel>
            {STATUS_ROLES.map((role) => (
              <SelectItem key={role} value={role}>
                <span className="flex items-center gap-2">
                  <RoleSwatch value={role} />
                  <Typography as="span" variant="caption">
                    {formatOptionLabel(role)}
                  </Typography>
                </span>
              </SelectItem>
            ))}
          </SelectGroup>
          <SelectSeparator />
          <SelectGroup>
            <SelectLabel>Categorical</SelectLabel>
            {HUE_ROLES.map((role) => (
              <SelectItem key={role} value={role}>
                <span className="flex items-center gap-2">
                  <RoleSwatch value={role} />
                  <Typography as="span" variant="caption">
                    {formatOptionLabel(role)}
                  </Typography>
                </span>
              </SelectItem>
            ))}
          </SelectGroup>
        </SelectContent>
      </Select>
    </div>
  );
}

/** Subtle vertical divider aligned to the control row on single-row widths. */
export function BackgroundEffectDivider() {
  return (
    <Separator
      orientation="vertical"
      className="bg-line hidden h-6 shrink-0 self-end xl:mb-1 xl:block"
    />
  );
}

export interface BackgroundEffectSelectOption<T extends string = string> {
  value: T;
  label: string;
}

export interface BackgroundEffectSelectProps<T extends string = string> {
  label: string;
  value: T;
  options: readonly BackgroundEffectSelectOption<T>[];
  onValueChange: (value: T) => void;
  triggerClassName?: string;
  contentClassName?: string;
  className?: string;
}

/**
 * Compact Select dropdown matching the reference control bar styling for larger
 * discrete option lists (presets, variants, icons, animations).
 */
export function BackgroundEffectSelect<T extends string>({
  label,
  value,
  options,
  onValueChange,
  triggerClassName,
  contentClassName,
  className,
}: BackgroundEffectSelectProps<T>) {
  return (
    <div
      data-slot="bg-effect-select"
      className={cn("flex w-fit shrink-0 flex-col gap-1", className)}
    >
      <Typography
        as="span"
        variant="fineprint"
        className="text-foreground-subtle px-0.5 leading-none font-medium tracking-wider uppercase"
      >
        {label}
      </Typography>
      <Select value={value} onValueChange={(next) => onValueChange(next as T)}>
        <SelectTrigger
          aria-label={label}
          size="sm"
          className={cn(
            "border-line bg-card text-card-foreground hover:border-control h-8 w-44 rounded-lg px-2.5",
            triggerClassName,
          )}
        >
          <SelectValue placeholder={label} />
        </SelectTrigger>
        <SelectContent className={cn("min-w-44", contentClassName)}>
          {options.map((option) => (
            <SelectItem key={option.value} value={option.value}>
              <Typography as="span" variant="caption">
                {option.label}
              </Typography>
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}

export interface BackgroundEffectFieldProps {
  label: string;
  children: ReactNode;
  className?: string;
}

/**
 * Labeled h-8 control group matching the reference toggle/action button rows.
 */
export function BackgroundEffectField({
  label,
  children,
  className,
}: BackgroundEffectFieldProps) {
  return (
    <div
      data-slot="bg-effect-field"
      className={cn("flex shrink-0 flex-col gap-1", className)}
    >
      <Typography
        as="span"
        variant="fineprint"
        className="text-foreground-subtle px-0.5 leading-none font-medium tracking-wider uppercase"
      >
        {label}
      </Typography>
      <div className="flex min-h-8 flex-wrap items-center gap-1.5">
        {children}
      </div>
    </div>
  );
}

export interface BackgroundEffectToggleProps {
  pressed: boolean;
  onPressedChange: (pressed: boolean) => void;
  children: ReactNode;
  disabled?: boolean;
  className?: string;
}

/**
 * Toggle button matching the reference control bar pattern (`aria-pressed`).
 */
export function BackgroundEffectToggle({
  pressed,
  onPressedChange,
  children,
  disabled,
  className,
}: BackgroundEffectToggleProps) {
  return (
    <Button
      type="button"
      size="xs"
      disabled={disabled}
      variant={pressed ? "secondary" : "outline"}
      aria-pressed={pressed}
      onClick={() => onPressedChange(!pressed)}
      className={className}
    >
      {children}
    </Button>
  );
}

export interface BackgroundEffectHeroProps {
  badge?: string;
  badgeColor?: BadgeColor;
  heading: string;
  subtext: string;
  primaryAction?: string;
  secondaryAction?: string;
  /** Inherit foreground color from parent surface (e.g. inside MaskContainer reveal layer). */
  inheritColor?: boolean;
  className?: string;
}

/**
 * Pure hero copy placed directly on top of a background effect with zero card,
 * surface, border, blur, or shadow wrapper behind the text.
 * CTA buttons automatically match `badgeColor` when it resolves to a ColorRole.
 */
export function BackgroundEffectHero({
  badge,
  badgeColor = "primary",
  heading,
  subtext,
  primaryAction = "Get started",
  secondaryAction = "Learn more",
  inheritColor = false,
  className,
}: BackgroundEffectHeroProps) {
  const buttonClasses = inheritColor
    ? {}
    : getBackgroundHeroButtonClasses(badgeColor);

  return (
    <div
      data-slot="bg-effect-hero"
      className={cn(
        "z-raised pointer-events-none relative flex max-w-2xl flex-col items-center gap-5 px-6 text-center",
        className,
      )}
    >
      {badge ? (
        <Badge
          variant={inheritColor ? "outline" : "tint"}
          color={badgeColor}
          size="sm"
          className={
            inheritColor
              ? "border-current bg-transparent text-current"
              : undefined
          }
        >
          {badge}
        </Badge>
      ) : null}
      <Typography
        as="h1"
        variant="display"
        className={cn(
          "tracking-tight text-balance",
          inheritColor ? "text-current" : "text-foreground-emphasis",
        )}
      >
        {heading}
      </Typography>
      <Typography
        variant="lead"
        className={cn(
          "max-w-xl text-balance",
          inheritColor ? "text-current opacity-90" : "text-foreground-muted",
        )}
      >
        {subtext}
      </Typography>
      {primaryAction || secondaryAction ? (
        <div className="pointer-events-auto mt-2 flex flex-wrap items-center justify-center gap-3">
          {primaryAction ? (
            <Button
              variant="primary"
              size="lg"
              className={buttonClasses.primary}
            >
              {primaryAction}
            </Button>
          ) : null}
          {secondaryAction ? (
            <Button
              variant="outline"
              size="lg"
              className={buttonClasses.outline}
            >
              {secondaryAction}
            </Button>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}

export interface BackgroundEffectStageProps {
  controls?: ReactNode;
  children: ReactNode;
  className?: string;
  viewportClassName?: string;
}

/**
 * Responsive full-panel background effect showcase that fills the available
 * Storybook Canvas or Docs panel cleanly with zero horizontal overflow.
 */
export function BackgroundEffectStage({
  controls,
  children,
  className,
  viewportClassName,
}: BackgroundEffectStageProps) {
  return (
    <div
      data-slot="bg-effect-stage"
      className={cn(
        "bg-background text-foreground flex w-full min-w-0 flex-col overflow-hidden",
        className,
      )}
    >
      {controls ? (
        <div
          data-slot="bg-effect-control-bar"
          className="border-line bg-section text-section-foreground flex w-full shrink-0 flex-wrap items-end gap-x-3 gap-y-2.5 border-b px-4 py-2.5"
        >
          {controls}
        </div>
      ) : null}
      <div
        data-slot="bg-effect-viewport"
        className={cn(
          "bg-background text-foreground relative flex min-h-0 w-full flex-1 items-center justify-center overflow-hidden",
          viewportClassName,
        )}
      >
        {children}
      </div>
    </div>
  );
}

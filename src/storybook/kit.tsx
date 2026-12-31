import type { ReactNode } from "react";
export { Frame, type FrameProps } from "../components/_shared/stage/frame";
export {
  Stage,
  StageItem,
  type StageProps,
} from "../components/_shared/stage/stage";
export {
  BACKGROUND_STAGE_PARAMETERS,
  BackgroundEffectDivider,
  BackgroundEffectField,
  type BackgroundEffectFieldProps,
  BackgroundEffectHero,
  type BackgroundEffectHeroProps,
  BackgroundEffectRoleSelect,
  type BackgroundEffectRoleSelectProps,
  BackgroundEffectSelect,
  type BackgroundEffectSelectOption,
  type BackgroundEffectSelectProps,
  BackgroundEffectStage,
  type BackgroundEffectStageProps,
  type BackgroundEffectTabOption,
  BackgroundEffectTabs,
  type BackgroundEffectTabsProps,
  BackgroundEffectToggle,
  type BackgroundEffectToggleProps,
  getBackgroundHeroButtonClasses,
  resolveBadgeColor,
} from "../components/_shared/stage/background-effect-stage";

export function Section({
  title,
  description,
  children,
}: {
  title: string;
  description?: string;
  children: ReactNode;
}) {
  return (
    <section className="grid min-w-0 gap-3">
      <header className="space-y-0.5">
        <h2 className="text-foreground-emphasis text-sm font-semibold tracking-tight">
          {title}
        </h2>
        {description && (
          <p className="text-foreground-muted text-xs leading-relaxed">
            {description}
          </p>
        )}
      </header>
      {children}
    </section>
  );
}

const layouts = {
  1: "grid-cols-1",
  2: "grid-cols-1 sm:grid-cols-2",
  3: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3",
  4: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4",
};
export function Matrix({
  children,
  columns = 3,
}: {
  children: ReactNode;
  columns?: keyof typeof layouts;
}) {
  return (
    <div
      className={[
        "grid w-full min-w-0 items-center gap-4",
        layouts[columns],
      ].join(" ")}
    >
      {children}
    </div>
  );
}

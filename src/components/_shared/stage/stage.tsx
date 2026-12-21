import { Frame, type FrameProps } from "./frame";
import { type ReactNode, useId } from "react";

interface HeadingProps {
  title: string;
  subtitle?: string | undefined;
  category?: string | undefined;
  description?: ReactNode;
  actions?: ReactNode;
  headingLevel?: undefined | 1 | 2 | 3 | 4 | 5 | 6;
}

export interface StageProps
  extends HeadingProps, Omit<FrameProps, "className"> {
  specs?: readonly string[];
  footer?: ReactNode;
  className?: string;
  canvasClassName?: string;
}

function Heading({
  id,
  title,
  category,
  subtitle,
  description,
  actions,
  headingLevel = 2,
}: HeadingProps & { id: string }) {
  const Tag = `h${headingLevel}` as const;
  return (
    <header className="flex flex-wrap items-start justify-between gap-4">
      <div className="min-w-0 flex-auto space-y-2 wrap-anywhere">
        <div className="flex flex-wrap items-center gap-2.5">
          {category && (
            <span className="border-line bg-primary-subtle text-primary-ink text-fineprint inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 font-medium">
              <span aria-hidden className="bg-primary size-1.5 rounded-full" />
              {category}
            </span>
          )}
          <Tag
            id={id}
            className="text-foreground-emphasis text-sm font-semibold tracking-tight sm:text-base"
          >
            {title}
          </Tag>
          {subtitle && (
            <span className="text-section-foreground-muted font-mono text-xs">
              {subtitle}
            </span>
          )}
        </div>
        {description && (
          <div className="text-section-foreground-muted max-w-3xl text-xs leading-relaxed sm:text-sm">
            {description}
          </div>
        )}
      </div>
      {actions && (
        <div
          data-slot="stage-actions"
          className="flex max-w-full shrink-0 flex-wrap items-center gap-2"
        >
          {actions}
        </div>
      )}
    </header>
  );
}

export function Stage({
  title,
  category,
  subtitle,
  description,
  headingLevel,
  actions,
  specs,
  footer,
  className,
  canvasClassName,
  surface = "ambient",
  padding = "generous",
  height = "medium",
  align = "center",
  ...frame
}: StageProps) {
  const id = useId();
  const hasFooter = Boolean(specs?.length || footer);
  return (
    <section
      aria-labelledby={id}
      data-slot="stage"
      className={[
        "border-line bg-card text-card-foreground w-full min-w-0 rounded-2xl border",
        className,
      ].join(" ")}
    >
      <div
        data-slot="stage-header"
        className="border-line bg-section text-section-foreground rounded-t-2xl border-b px-5 py-4 sm:px-6"
      >
        <Heading
          id={id}
          title={title}
          {...{ category, subtitle, description, headingLevel, actions }}
        />
      </div>
      <Frame
        {...frame}
        surface={surface}
        padding={padding}
        height={height}
        align={align}
        className={[hasFooter ? "" : "rounded-b-2xl", canvasClassName]
          .filter(Boolean)
          .join(" ")}
      />
      {hasFooter && (
        <footer
          data-slot="stage-footer"
          className="border-line bg-section text-section-foreground flex flex-wrap items-center justify-between gap-3 rounded-b-2xl border-t px-5 py-3 sm:px-6"
        >
          {specs?.length ? (
            <ul
              data-slot="stage-specs"
              className="flex min-w-0 flex-wrap gap-1.5"
            >
              {specs.map((spec) => (
                <li
                  className="border-line bg-card text-card-foreground-muted rounded-md border px-2 py-0.5 font-mono text-xs wrap-anywhere"
                  key={spec}
                >
                  {spec}
                </li>
              ))}
            </ul>
          ) : null}
          {footer && (
            <div className="text-section-foreground-muted min-w-0 text-xs wrap-anywhere">
              {footer}
            </div>
          )}
        </footer>
      )}
    </section>
  );
}

export function StageItem({
  label,
  children,
  hint,
}: {
  label: string;
  children: ReactNode;
  hint?: string;
}) {
  return (
    <figure className="flex w-full min-w-0 flex-col items-center gap-2.5 p-3">
      <div className="flex w-full max-w-full flex-wrap items-center justify-center gap-2">
        {children}
      </div>
      <figcaption className="text-center text-xs wrap-anywhere">
        <span className="text-foreground font-medium">{label}</span>
        {hint && (
          <span className="text-foreground-subtle mt-0.5 block font-mono">
            {hint}
          </span>
        )}
      </figcaption>
    </figure>
  );
}

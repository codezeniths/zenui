import { type ReactNode, useId } from "react";

const surfaces = {
  flat: "bg-background text-foreground",
  card: "bg-card text-card-foreground",
  ambient: "bg-card text-card-foreground",
  section: "bg-section text-section-foreground",
  raised: "bg-card text-card-foreground shadow-float",
  inset: "bg-card-inset text-card-foreground",
  grid: "bg-card text-card-foreground",
  busy: "bg-section text-section-foreground",
  inverse: "bg-primary text-primary-foreground",
};
const spacing = {
  none: "p-0",
  compact: "p-4",
  normal: "p-6",
  generous: "p-6 sm:p-10 lg:p-12",
};
const heights = {
  fit: "",
  small: "min-h-40",
  medium: "min-h-64",
  large: "min-h-96",
};
const alignment = {
  center: "flex flex-col justify-center items-center",
  start: "flex flex-col items-start",
  stretch: "flex flex-col justify-center items-stretch",
  flow: "",
};
const overflowClasses = {
  visible: "overflow-visible",
  hidden: "overflow-hidden",
  auto: "overflow-auto",
};

export interface FrameProps {
  children: ReactNode;
  surface?: keyof typeof surfaces;
  padding?: keyof typeof spacing;
  height?: keyof typeof heights;
  align?: keyof typeof alignment;
  overflow?: keyof typeof overflowClasses;
  boundaryLabel?: string;
  className?: string | undefined;
}

function AmbientGlow() {
  const gradId = useId();
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      preserveAspectRatio="none"
      style={{ borderRadius: "inherit" }}
      className="text-primary pointer-events-none absolute inset-0 size-full overflow-hidden"
    >
      <defs>
        <radialGradient id={gradId} cx="50%" cy="0%" r="72%">
          <stop offset="0%" stopColor="currentColor" stopOpacity="0.09" />
          <stop offset="55%" stopColor="currentColor" stopOpacity="0.03" />
          <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${gradId})`} />
    </svg>
  );
}

function Backdrop({ busy }: { busy: boolean }) {
  const patternId = useId();
  const maskGradId = useId();
  const maskId = useId();
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      style={{ borderRadius: "inherit" }}
      className="text-line pointer-events-none absolute inset-0 size-full overflow-hidden"
    >
      <defs>
        <pattern
          id={patternId}
          width={busy ? 80 : 18}
          height={busy ? 80 : 18}
          patternUnits="userSpaceOnUse"
        >
          {busy ? (
            <>
              <rect width="40" height="40" className="fill-primary-subtle" />
              <rect
                x="40"
                y="40"
                width="40"
                height="40"
                className="fill-secondary-muted"
              />
            </>
          ) : (
            <circle cx="9" cy="9" r="1" fill="currentColor" />
          )}
        </pattern>
        <radialGradient id={maskGradId} cx="50%" cy="50%" r="58%">
          <stop offset="0%" stopColor="white" stopOpacity="1" />
          <stop offset="55%" stopColor="white" stopOpacity="0.7" />
          <stop offset="100%" stopColor="white" stopOpacity="0" />
        </radialGradient>
        <mask id={maskId}>
          <rect width="100%" height="100%" fill={`url(#${maskGradId})`} />
        </mask>
      </defs>
      <rect
        width="100%"
        height="100%"
        fill={`url(#${patternId})`}
        mask={`url(#${maskId})`}
      />
    </svg>
  );
}

export function Frame({
  surface = "flat",
  padding = "normal",
  height = "fit",
  align = "flow",
  overflow = "visible",
  boundaryLabel,
  className,
  children,
}: FrameProps) {
  return (
    <div
      data-slot="stage-frame"
      className={[
        "relative min-w-0",
        surfaces[surface],
        spacing[padding],
        overflowClasses[overflow],
        className,
      ].join(" ")}
    >
      {surface === "ambient" && <AmbientGlow />}
      {(surface === "grid" || surface === "busy") && (
        <Backdrop busy={surface === "busy"} />
      )}
      {surface === "grid" && <AmbientGlow />}
      <div
        className={[
          "relative min-w-0",
          boundaryLabel && "border-control rounded-lg border border-dashed p-4",
        ]
          .filter(Boolean)
          .join(" ")}
      >
        {boundaryLabel && (
          <div className="typography-data mb-4 wrap-anywhere">
            {boundaryLabel}
          </div>
        )}
        <div
          data-slot="stage-content"
          className={["min-w-0 gap-4", alignment[align], heights[height]].join(
            " ",
          )}
        >
          {children}
        </div>
      </div>
    </div>
  );
}

import * as React from "react";

const CLOUDS = [
  {
    id: "upper",
    y: 0.7,
    startX: 6.2,
    endX: -4.2,
    duration: "12s",
    begin: "0s",
    scale: 0.9,
  },
  {
    id: "lower",
    y: 3.1,
    startX: 6.2,
    endX: -4.2,
    duration: "12s",
    begin: "-6s",
    scale: 1.05,
  },
] as const;

const STARS = [
  { x: 9.8, y: 1.4, size: 0.85, begin: "0s" },
  { x: 6.6, y: 1.9, size: 0.7, begin: "1.6s" },
  { x: 8.6, y: 2.8, size: 0.95, begin: "0.8s" },
  { x: 10.3, y: 4.3, size: 0.68, begin: "2.2s" },
  { x: 7.4, y: 4.6, size: 0.78, begin: "1.2s" },
] as const;

const CRATERS = [
  { cx: 22, cy: 20, r: 12, ring: true },
  { cx: 58, cy: 22, r: 8.5, ring: true },
  { cx: 79, cy: 40, r: 4.5, ring: false },
  { cx: 66, cy: 62, r: 11, ring: false },
  { cx: 17, cy: 70, r: 5.5, ring: false },
  { cx: 36, cy: 82, r: 3.5, ring: false },
] as const;

export interface SkyLayerProps {
  opacity: number;
  reducedMotion?: boolean;
}

export function DaySky({ opacity, reducedMotion = false }: SkyLayerProps) {
  const uid = React.useId().replace(/:/g, "");

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden rounded-full transition-opacity duration-700 ease-in-out"
      style={{ opacity }}
    >
      <svg
        viewBox="0 0 12 6.2"
        preserveAspectRatio="xMidYMid slice"
        className="h-full w-full"
      >
        <defs>
          <linearGradient id={`${uid}-sky`} x1="0%" y1="0%" x2="10%" y2="100%">
            <stop offset="0%" stopColor="var(--amber)" stopOpacity="0.65" />
            <stop
              offset="100%"
              stopColor="var(--amber-subtle)"
              stopOpacity="1"
            />
          </linearGradient>
          <radialGradient id={`${uid}-glow`} cx="80%" cy="50%" r="48%">
            <stop offset="0%" stopColor="var(--card)" stopOpacity="0.65" />
            <stop
              offset="100%"
              stopColor="var(--amber-subtle)"
              stopOpacity="0"
            />
          </radialGradient>
        </defs>

        <rect width="12" height="6.2" fill={`url(#${uid}-sky)`} />
        <rect width="12" height="6.2" fill={`url(#${uid}-glow)`} />

        {CLOUDS.map((cloud) => (
          <g key={cloud.id} transform={`translate(${cloud.startX} ${cloud.y})`}>
            {!reducedMotion && (
              <animateTransform
                attributeName="transform"
                type="translate"
                from={`${cloud.startX} ${cloud.y}`}
                to={`${cloud.endX} ${cloud.y}`}
                dur={cloud.duration}
                begin={cloud.begin}
                repeatCount="indefinite"
                additive="replace"
              />
            )}
            <g transform={`scale(${0.045 * cloud.scale})`}>
              <circle
                cx="17"
                cy="23"
                r="10"
                fill="var(--card)"
                fillOpacity="0.92"
              />
              <circle
                cx="32"
                cy="16"
                r="13"
                fill="var(--card)"
                fillOpacity="0.92"
              />
              <circle
                cx="48"
                cy="23"
                r="10"
                fill="var(--card)"
                fillOpacity="0.92"
              />
              <rect
                x="17"
                y="23"
                width="31"
                height="10"
                rx="5"
                fill="var(--card)"
                fillOpacity="0.92"
              />
              <circle
                cx="26"
                cy="14"
                r="7"
                fill="var(--card)"
                fillOpacity="0.72"
              />
            </g>
          </g>
        ))}
      </svg>
    </div>
  );
}

export function NightSky({ opacity, reducedMotion = false }: SkyLayerProps) {
  const uid = React.useId().replace(/:/g, "");

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden rounded-full transition-opacity duration-700 ease-in-out"
      style={{ opacity }}
    >
      <svg
        viewBox="0 0 12 6.2"
        preserveAspectRatio="xMidYMid slice"
        className="h-full w-full"
      >
        <defs>
          <linearGradient
            id={`${uid}-night`}
            x1="0%"
            y1="0%"
            x2="25%"
            y2="100%"
          >
            <stop offset="15%" stopColor="var(--background)" stopOpacity="1" />
            <stop
              offset="100%"
              stopColor="var(--primary-muted)"
              stopOpacity="1"
            />
          </linearGradient>
          <radialGradient id={`${uid}-wash`} cx="24%" cy="50%" r="50%">
            <stop offset="0%" stopColor="var(--primary)" stopOpacity="0.28" />
            <stop offset="100%" stopColor="var(--primary)" stopOpacity="0" />
          </radialGradient>
          <linearGradient id={`${uid}-comet`} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="var(--foreground)" stopOpacity="0" />
            <stop
              offset="100%"
              stopColor="var(--foreground)"
              stopOpacity="0.85"
            />
          </linearGradient>
        </defs>

        <rect width="12" height="6.2" fill={`url(#${uid}-night)`} />
        <rect width="12" height="6.2" fill={`url(#${uid}-wash)`} />

        {STARS.map((star, index) => (
          <g
            key={index}
            transform={`translate(${star.x} ${star.y}) scale(${star.size / 24})`}
          >
            <path
              d="M12 0c.8 7.3 4.7 11.2 12 12-7.3.8-11.2 4.7-12 12-.8-7.3-4.7-11.2-12-12C7.3 11.2 11.2 7.3 12 0Z"
              fill="var(--foreground)"
              fillOpacity="0.92"
            >
              {!reducedMotion && (
                <animate
                  attributeName="fill-opacity"
                  values="0.35;1;0.35"
                  dur="3.2s"
                  begin={star.begin}
                  repeatCount="indefinite"
                />
              )}
            </path>
          </g>
        ))}

        <g transform="translate(5.4 1.2)" opacity={reducedMotion ? 0.35 : 0}>
          <g transform="rotate(22)">
            <rect
              x="0"
              y="0"
              width="2.6"
              height="0.09"
              rx="0.045"
              fill={`url(#${uid}-comet)`}
            />
          </g>
          {!reducedMotion && (
            <>
              <animate
                attributeName="opacity"
                values="0;0.9;0;0"
                keyTimes="0;0.08;0.24;1"
                dur="7.5s"
                begin="2s"
                repeatCount="indefinite"
              />
              <animateTransform
                attributeName="transform"
                type="translate"
                values="5.0 0.8;8.6 2.2;8.6 2.2"
                keyTimes="0;0.24;1"
                dur="7.5s"
                begin="2s"
                repeatCount="indefinite"
              />
            </>
          )}
        </g>
      </svg>
    </div>
  );
}

export interface CelestialFaceProps {
  opacity?: number;
  scale?: number;
  rotate?: number;
}

export function SunFace({
  opacity = 1,
  scale = 1,
  rotate = 0,
}: CelestialFaceProps) {
  const uid = React.useId().replace(/:/g, "");

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 rounded-full transition-transform duration-500 ease-in-out"
      style={{
        opacity,
        transform: `scale(${scale}) rotate(${rotate}deg)`,
      }}
    >
      <svg viewBox="0 0 100 100" className="h-full w-full">
        <defs>
          <radialGradient id={`${uid}-sun`} cx="65%" cy="30%" r="72%">
            <stop offset="0%" stopColor="var(--card)" stopOpacity="1" />
            <stop
              offset="42%"
              stopColor="var(--amber-subtle)"
              stopOpacity="1"
            />
            <stop offset="100%" stopColor="var(--amber)" stopOpacity="1" />
          </radialGradient>
        </defs>
        <circle cx="50" cy="50" r="50" fill={`url(#${uid}-sun)`} />
      </svg>
    </div>
  );
}

export function MoonFace({
  opacity = 1,
  scale = 1,
  rotate = 0,
}: CelestialFaceProps) {
  const uid = React.useId().replace(/:/g, "");

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 rounded-full transition-transform duration-500 ease-in-out"
      style={{
        opacity,
        transform: `scale(${scale}) rotate(${rotate}deg)`,
      }}
    >
      <svg viewBox="0 0 100 100" className="h-full w-full">
        <defs>
          <radialGradient id={`${uid}-moon`} cx="35%" cy="30%" r="74%">
            <stop
              offset="0%"
              stopColor="var(--foreground)"
              stopOpacity="0.98"
            />
            <stop
              offset="58%"
              stopColor="var(--foreground-muted)"
              stopOpacity="0.92"
            />
            <stop offset="100%" stopColor="var(--primary)" stopOpacity="0.88" />
          </radialGradient>
        </defs>
        <circle cx="50" cy="50" r="50" fill={`url(#${uid}-moon)`} />
        {CRATERS.map((crater, index) => (
          <circle
            key={index}
            cx={crater.cx}
            cy={crater.cy}
            r={crater.r}
            fill={crater.ring ? "none" : "var(--primary-subtle)"}
            fillOpacity={crater.ring ? 0 : 0.35}
            stroke={crater.ring ? "var(--primary-muted)" : "none"}
            strokeOpacity={crater.ring ? 0.45 : 0}
            strokeWidth={crater.ring ? 1.5 : 0}
          />
        ))}
      </svg>
    </div>
  );
}

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "#components/panels/card";
import { Matrix, Stage } from "#storybook/kit";
import { Badge } from "#components/primitives/badge";
import preview from "#.storybook/preview";
import { title } from "#storybook/title";

import { ConcentricSpinner } from "../effects/concentric-spinner";
import { DestructiveSpinner } from "../effects/destructive-spinner";
import { DotsRingSpinner } from "../effects/dots-ring-spinner";
import { LiquidWaveSpinner } from "../effects/liquid-wave-spinner";
import { MotionLoader } from "../effects/motion-loader";
import { OrbitalSpinner } from "../effects/orbital-spinner";
import { SparkSpinner } from "../effects/spark-spinner";
import { SuccessSpinner } from "../effects/success-spinner";
import { WarningSpinner } from "../effects/warning-spinner";

const meta = preview.meta({
  ...title("feedback", "spinner", "Effects"),
  component: ConcentricSpinner,
  parameters: { controls: { disable: true } },
});

export default meta;

export const Gallery = meta.story({
  tags: ["!test"],
  render: () => (
    <Stage
      category="Effects"
      subtitle="9 drop-in spinner treatments"
      title="Spinner Effects Gallery"
      description="Multi-ring orbitals, liquid vessels, procedural motion loaders, flaring sparks, and semantic status micro-spinners honoring prefers-reduced-motion. Open any individual effect entry in the sidebar for full Controls and multi-stage showcases."
      specs={["9 effects", "17 colors", "prefers-reduced-motion"]}
      surface="ambient"
      align="stretch"
      height="fit"
    >
      <div className="mx-auto w-full max-w-5xl">
        <Matrix columns={3}>
          <Card className="h-full">
            <CardHeader>
              <div className="flex items-center justify-between gap-2">
                <CardTitle>ConcentricSpinner</CardTitle>
                <Badge variant="tint" color="primary" size="sm">
                  concentric
                </Badge>
              </div>
              <CardDescription>
                Three alternating counter-rotating rings tuned to harmonic
                orbital speeds.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex h-28 items-center justify-center">
              <ConcentricSpinner size={52} color="primary" />
            </CardContent>
          </Card>

          <Card className="h-full">
            <CardHeader>
              <div className="flex items-center justify-between gap-2">
                <CardTitle>OrbitalSpinner</CardTitle>
                <Badge variant="tint" color="indigo" size="sm">
                  orbital
                </Badge>
              </div>
              <CardDescription>
                Planetary laser arcs with directional message placement around
                the orbit.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex h-28 items-center justify-center">
              <OrbitalSpinner size={52} color="primary" />
            </CardContent>
          </Card>

          <Card className="h-full">
            <CardHeader>
              <div className="flex items-center justify-between gap-2">
                <CardTitle>DotsRingSpinner</CardTitle>
                <Badge variant="tint" color="cyan" size="sm">
                  dots-ring
                </Badge>
              </div>
              <CardDescription>
                Radial constellation of orbital dots pulsing in a sequential
                circular wave.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex h-28 items-center justify-center">
              <DotsRingSpinner size={48} color="primary" />
            </CardContent>
          </Card>

          <Card className="h-full">
            <CardHeader>
              <div className="flex items-center justify-between gap-2">
                <CardTitle>SparkSpinner</CardTitle>
                <Badge variant="tint" color="violet" size="sm">
                  spark
                </Badge>
              </div>
              <CardDescription>
                Eight flaring petals oscillating in a harmonic starwave driven
                by CSS vars.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex h-28 items-center justify-center">
              <SparkSpinner size={36} color="primary" />
            </CardContent>
          </Card>

          <Card className="h-full">
            <CardHeader>
              <div className="flex items-center justify-between gap-2">
                <CardTitle>LiquidWaveSpinner</CardTitle>
                <Badge variant="tint" color="teal" size="sm">
                  liquid-wave
                </Badge>
              </div>
              <CardDescription>
                Circular fluid vessel with dual out-of-phase waves and text
                morphing.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex h-28 items-center justify-center">
              <LiquidWaveSpinner size="sm" color="primary" hideText />
            </CardContent>
          </Card>

          <Card className="h-full">
            <CardHeader>
              <div className="flex items-center justify-between gap-2">
                <CardTitle>MotionLoader</CardTitle>
                <Badge variant="tint" color="emerald" size="sm">
                  17 variants
                </Badge>
              </div>
              <CardDescription>
                Procedural catalog covering morph, comet, metaballs, ASCII,
                dither, and helix.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex h-28 items-center justify-center">
              <MotionLoader variant="helix" size={40} color="primary" />
            </CardContent>
          </Card>

          <Card className="h-full">
            <CardHeader>
              <div className="flex items-center justify-between gap-2">
                <CardTitle>SuccessSpinner</CardTitle>
                <Badge variant="tint" color="success" size="sm">
                  success
                </Badge>
              </div>
              <CardDescription>
                Counter-rotating emerald arcs with a soft pulsing confirmation
                core.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex h-28 items-center justify-center">
              <SuccessSpinner size={32} />
            </CardContent>
          </Card>

          <Card className="h-full">
            <CardHeader>
              <div className="flex items-center justify-between gap-2">
                <CardTitle>WarningSpinner</CardTitle>
                <Badge variant="tint" color="warning" size="sm">
                  warning
                </Badge>
              </div>
              <CardDescription>
                High-alert amber dual-arc spinner with a rapid caution blink
                core.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex h-28 items-center justify-center">
              <WarningSpinner size={32} />
            </CardContent>
          </Card>

          <Card className="h-full">
            <CardHeader>
              <div className="flex items-center justify-between gap-2">
                <CardTitle>DestructiveSpinner</CardTitle>
                <Badge variant="tint" color="destructive" size="sm">
                  destructive
                </Badge>
              </div>
              <CardDescription>
                Inline laser arcs and overlay purge sequence with cycling status
                steps.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex h-28 items-center justify-center">
              <DestructiveSpinner mode="inline" className="size-8" />
            </CardContent>
          </Card>
        </Matrix>
      </div>
    </Stage>
  ),
});

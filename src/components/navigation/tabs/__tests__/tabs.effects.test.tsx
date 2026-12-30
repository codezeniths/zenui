import { afterEach, describe, expect, it, vi } from "vitest";
import { Bell, Compass, Home, User } from "lucide-react";
import { render, screen } from "@testing-library/react";
import { axe } from "vitest-axe";
import { createRef } from "react";
import userEvent from "@testing-library/user-event";

let mockReducedMotion = false;

vi.mock("motion/react", async (importOriginal) => {
  const actual = await importOriginal<typeof import("motion/react")>();
  return {
    ...actual,
    useReducedMotion: () => mockReducedMotion,
  };
});

import {
  type BaseTabEffectProps,
  TAB_EFFECT_TONES,
  type TabEffectItem,
  TABS_TONE_TOKENS,
} from "../effects/_shared/shared";
import { ExpandingTabs } from "../effects/expanding-tabs";
import { FloatingNotchTabs } from "../effects/floating-notch-tabs";
import { GlueyTabs } from "../effects/gluey-tabs";
import { GooeyTabs } from "../effects/gooey-tabs";
import { LiquidGlassTabs } from "../effects/liquid-glass-tabs";
import { NeonWaveTabs } from "../effects/neon-wave-tabs";
import { RippleHopTabs } from "../effects/ripple-hop-tabs";
import { SpotlightTabs } from "../effects/spotlight-tabs";
import { StickerTabs } from "../effects/sticker-tabs";
import { SwipeTabs } from "../effects/swipe-tabs";
import { TrackTabs } from "../effects/track-tabs";

const SAMPLE_ITEMS: TabEffectItem[] = [
  {
    id: "home",
    title: "Home",
    icon: <Home className="size-4" aria-hidden="true" />,
    content: "Home panel",
  },
  {
    id: "explore",
    title: "Explore",
    icon: <Compass className="size-4" aria-hidden="true" />,
    content: "Explore panel",
  },
  {
    id: "alerts",
    title: "Alerts",
    icon: <Bell className="size-4" aria-hidden="true" />,
    content: "Alerts panel",
  },
  {
    id: "profile",
    title: "Profile",
    icon: <User className="size-4" aria-hidden="true" />,
    content: "Profile panel",
    disabled: true,
  },
];

interface EffectEntry {
  name: string;
  effectAttr: string;
  Component: (props: BaseTabEffectProps) => React.JSX.Element;
}

const EFFECTS: EffectEntry[] = [
  { name: "ExpandingTabs", effectAttr: "expanding", Component: ExpandingTabs },
  {
    name: "FloatingNotchTabs",
    effectAttr: "floating-notch",
    Component: FloatingNotchTabs,
  },
  { name: "GlueyTabs", effectAttr: "gluey", Component: GlueyTabs },
  { name: "GooeyTabs", effectAttr: "gooey", Component: GooeyTabs },
  {
    name: "LiquidGlassTabs",
    effectAttr: "liquid-glass",
    Component: LiquidGlassTabs,
  },
  { name: "NeonWaveTabs", effectAttr: "neon-wave", Component: NeonWaveTabs },
  {
    name: "RippleHopTabs",
    effectAttr: "ripple-hop",
    Component: RippleHopTabs,
  },
  { name: "SpotlightTabs", effectAttr: "spotlight", Component: SpotlightTabs },
  { name: "StickerTabs", effectAttr: "sticker", Component: StickerTabs },
  { name: "SwipeTabs", effectAttr: "swipe", Component: SwipeTabs },
  { name: "TrackTabs", effectAttr: "track", Component: TrackTabs },
];

afterEach(() => {
  mockReducedMotion = false;
  vi.restoreAllMocks();
});

describe("TABS_TONE_TOKENS", () => {
  it("covers all 17 semantic and categorical color roles", () => {
    expect(TAB_EFFECT_TONES).toHaveLength(17);
    for (const tone of TAB_EFFECT_TONES) {
      expect(TABS_TONE_TOKENS[tone]).toBeDefined();
      expect(TABS_TONE_TOKENS[tone].solid.length).toBeGreaterThan(0);
      expect(TABS_TONE_TOKENS[tone].tint.length).toBeGreaterThan(0);
      expect(TABS_TONE_TOKENS[tone].colorVar).toMatch(/^var\(--/);
    }
  });
});

describe.each(EFFECTS)("$name effect contract", ({ effectAttr, Component }) => {
  it("renders data-slot='tabs', data-effect, forwards ref, and merges className", () => {
    const ref = createRef<HTMLDivElement>();
    const { container } = render(
      <Component
        ref={ref}
        defaultValue="home"
        items={SAMPLE_ITEMS}
        className="max-w-xl"
      />,
    );

    const root = container.querySelector('[data-slot="tabs"]');
    expect(root).not.toBeNull();
    expect(root).toHaveAttribute("data-effect", effectAttr);
    expect(root).toHaveClass("max-w-xl");
    expect(ref.current).toBe(root);
    expect(screen.getByRole("tablist")).toBeInTheDocument();
    expect(screen.getByText("Home panel")).toBeInTheDocument();
  });

  it("switches tabs on click and keyboard arrow navigation, skipping disabled tabs", async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();

    render(
      <Component
        defaultValue="home"
        items={SAMPLE_ITEMS}
        onValueChange={onValueChange}
      />,
    );

    const exploreTab = screen.getByRole("tab", { name: "Explore" });
    await user.click(exploreTab);
    expect(onValueChange).toHaveBeenCalledWith("explore");
    expect(exploreTab).toHaveAttribute("data-state", "active");
    expect(screen.getByText("Explore panel")).toBeInTheDocument();

    exploreTab.focus();
    await user.keyboard("{ArrowRight}");
    const alertsTab = screen.getByRole("tab", { name: "Alerts" });
    expect(alertsTab).toHaveFocus();
    expect(alertsTab).toHaveAttribute("data-state", "active");
    expect(screen.getByText("Alerts panel")).toBeInTheDocument();

    const profileTab = screen.getByRole("tab", { name: "Profile" });
    expect(profileTab).toBeDisabled();
  });

  it("supports controlled value prop", () => {
    const { rerender } = render(
      <Component value="home" items={SAMPLE_ITEMS} />,
    );
    expect(screen.getByText("Home panel")).toBeInTheDocument();

    rerender(<Component value="alerts" items={SAMPLE_ITEMS} />);
    expect(screen.getByText("Alerts panel")).toBeInTheDocument();
  });

  it("renders cleanly under prefers-reduced-motion", () => {
    mockReducedMotion = true;
    const { container } = render(
      <Component defaultValue="explore" items={SAMPLE_ITEMS} />,
    );

    const root = container.querySelector('[data-slot="tabs"]');
    expect(root).toHaveAttribute("data-effect", effectAttr);
    expect(screen.getByText("Explore panel")).toBeInTheDocument();
  });

  it("passes vitest-axe accessibility checks", async () => {
    const { container } = render(
      <Component defaultValue="home" items={SAMPLE_ITEMS} />,
    );
    expect(await axe(container)).toHaveNoViolations();
  });
});

describe("Tabs effects extra modes", () => {
  it("supports icon-only and text-only display modes with accessible names", () => {
    const { rerender } = render(
      <TrackTabs defaultValue="home" displayMode="icon" items={SAMPLE_ITEMS} />,
    );
    expect(screen.getByRole("tab", { name: "Home" })).toBeInTheDocument();
    expect(screen.getByRole("tab", { name: "Explore" })).toBeInTheDocument();

    rerender(
      <TrackTabs defaultValue="home" displayMode="text" items={SAMPLE_ITEMS} />,
    );
    expect(screen.getByRole("tab", { name: "Home" })).toBeInTheDocument();
  });

  it("supports vertical orientation on SwipeTabs and TrackTabs", () => {
    const { container, rerender } = render(
      <SwipeTabs
        defaultValue="home"
        orientation="vertical"
        items={SAMPLE_ITEMS}
      />,
    );
    expect(container.querySelector('[data-slot="tabs"]')).toHaveAttribute(
      "data-orientation",
      "vertical",
    );

    rerender(
      <TrackTabs
        defaultValue="home"
        orientation="vertical"
        items={SAMPLE_ITEMS}
      />,
    );
    expect(container.querySelector('[data-slot="tabs"]')).toHaveAttribute(
      "data-orientation",
      "vertical",
    );
  });

  it("renders all 17 tone attributes on SpotlightTabs without errors", () => {
    const { container } = render(
      <div>
        {TAB_EFFECT_TONES.map((tone) => (
          <SpotlightTabs
            key={tone}
            defaultValue="home"
            tone={tone}
            items={SAMPLE_ITEMS.slice(0, 2)}
          />
        ))}
      </div>,
    );

    TAB_EFFECT_TONES.forEach((tone) => {
      expect(container.querySelector(`[data-tone="${tone}"]`)).not.toBeNull();
    });
  });

  it("supports ExpandingTabs pillStyle options", () => {
    const { container, rerender } = render(
      <ExpandingTabs
        defaultValue="home"
        pillStyle="solid"
        items={SAMPLE_ITEMS}
      />,
    );
    expect(container.querySelector('[data-slot="tabs"]')).toHaveAttribute(
      "data-pill-style",
      "solid",
    );

    rerender(
      <ExpandingTabs
        defaultValue="home"
        pillStyle="surface"
        items={SAMPLE_ITEMS}
      />,
    );
    expect(container.querySelector('[data-slot="tabs"]')).toHaveAttribute(
      "data-pill-style",
      "surface",
    );
  });

  it("supports FloatingNotchTabs bubble mode and LiquidGlassTabs neon-lens mode", () => {
    const { container } = render(
      <div>
        <FloatingNotchTabs
          defaultValue="home"
          notchStyle="bubble"
          items={SAMPLE_ITEMS}
        />
        <LiquidGlassTabs
          defaultValue="home"
          lensVariant="neon-lens"
          items={SAMPLE_ITEMS}
        />
      </div>,
    );

    expect(
      container.querySelector('[data-effect="floating-notch"]'),
    ).toHaveAttribute("data-notch-style", "bubble");
    expect(
      container.querySelector('[data-effect="liquid-glass"]'),
    ).toHaveAttribute("data-lens-variant", "neon-lens");
  });

  it("supports ExpandingTabs displayMode options without leaking DOM props", () => {
    const { container, rerender } = render(
      <ExpandingTabs
        defaultValue="home"
        displayMode="icon"
        items={SAMPLE_ITEMS}
      />,
    );
    expect(
      container.querySelector('[data-effect="expanding"]'),
    ).toHaveAttribute("data-display-mode", "icon");
    expect(screen.getByRole("tab", { name: "Home" })).toBeInTheDocument();
    expect(screen.queryByText("Home")).not.toBeInTheDocument();

    rerender(
      <ExpandingTabs
        defaultValue="home"
        displayMode="text"
        items={SAMPLE_ITEMS}
      />,
    );
    expect(
      container.querySelector('[data-effect="expanding"]'),
    ).toHaveAttribute("data-display-mode", "text");
    expect(screen.getByText("Home")).toBeInTheDocument();
    expect(screen.getByText("Explore")).toBeInTheDocument();
  });

  it("supports SpotlightTabs showBeam toggle", () => {
    const { container, rerender } = render(
      <SpotlightTabs defaultValue="home" showBeam items={SAMPLE_ITEMS} />,
    );
    expect(
      container.querySelector('[data-slot="spotlight-tabs-cone"]'),
    ).not.toBeNull();

    rerender(
      <SpotlightTabs
        defaultValue="home"
        showBeam={false}
        items={SAMPLE_ITEMS}
      />,
    );
    expect(
      container.querySelector('[data-slot="spotlight-tabs-cone"]'),
    ).toBeNull();
  });

  it("supports GlueyTabs viscosity presets and TrackTabs nodeStyle variants", () => {
    const { container } = render(
      <div>
        <GlueyTabs defaultValue="home" viscosity="light" items={SAMPLE_ITEMS} />
        <GlueyTabs defaultValue="home" viscosity="heavy" items={SAMPLE_ITEMS} />
        <TrackTabs defaultValue="home" nodeStyle="ring" items={SAMPLE_ITEMS} />
        <TrackTabs
          defaultValue="home"
          nodeStyle="capsule"
          items={SAMPLE_ITEMS}
        />
      </div>,
    );

    const glueyNodes = container.querySelectorAll('[data-effect="gluey"]');
    expect(glueyNodes[0]).toHaveAttribute("data-viscosity", "light");
    expect(glueyNodes[1]).toHaveAttribute("data-viscosity", "heavy");

    const trackNodes = container.querySelectorAll('[data-effect="track"]');
    expect(trackNodes[0]).toHaveAttribute("data-node-style", "ring");
    expect(trackNodes[1]).toHaveAttribute("data-node-style", "capsule");
  });

  it("supports GooeyTabs, NeonWaveTabs, RippleHopTabs, and StickerTabs numeric tuning props", () => {
    const { container } = render(
      <div>
        <GooeyTabs defaultValue="home" blurAmount={10} items={SAMPLE_ITEMS} />
        <NeonWaveTabs
          defaultValue="home"
          waveHeight={18}
          items={SAMPLE_ITEMS}
        />
        <RippleHopTabs
          defaultValue="home"
          hopHeight={16}
          items={SAMPLE_ITEMS}
        />
        <StickerTabs defaultValue="home" peelAngle={-10} items={SAMPLE_ITEMS} />
      </div>,
    );

    expect(container.querySelector('[data-effect="gooey"]')).not.toBeNull();
    expect(container.querySelector('[data-effect="neon-wave"]')).not.toBeNull();
    expect(
      container.querySelector('[data-effect="ripple-hop"]'),
    ).not.toBeNull();
    expect(container.querySelector('[data-effect="sticker"]')).not.toBeNull();
  });
});

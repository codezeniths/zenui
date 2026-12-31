import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { axe } from "vitest-axe";
import { createRef } from "react";
import { MotionConfig } from "motion/react";
import userEvent from "@testing-library/user-event";

let mockReducedMotion = false;

vi.mock("motion/react", async (importOriginal) => {
  const actual = await importOriginal<typeof import("motion/react")>();
  return {
    ...actual,
    useReducedMotion: () => mockReducedMotion,
  };
});

import { Mark, MarkerText, MarkerTextDemo } from "../widgets/marker-text";
import { Spoiler, SpoilerText } from "../widgets/spoiler-text";
import {
  TEXT_HOVER_EFFECT_PRESETS,
  TextHoverEffect,
} from "../widgets/text-hover-effect";
import { TypingAnimation } from "../widgets/typing-animation";
import { VideoText } from "../widgets/video-text";

afterEach(() => {
  mockReducedMotion = false;
  vi.useRealTimers();
  vi.restoreAllMocks();
});

describe("MarkerText widget", () => {
  it("renders container with data-slot, forwards ref, and preserves semantic mark/s tags", () => {
    const ref = createRef<HTMLElement>();
    render(
      <MarkerText ref={ref} show>
        <Mark type="highlight">Highlighted phrase</Mark>{" "}
        <Mark type="underline">Underlined phrase</Mark>{" "}
        <Mark type="circle">Circled phrase</Mark>{" "}
        <Mark type="box">Boxed phrase</Mark>{" "}
        <Mark type="strike">Struck phrase</Mark>
      </MarkerText>,
    );

    expect(ref.current).toHaveAttribute("data-slot", "marker-text");
    expect(screen.getByText("Highlighted phrase").tagName).toBe("MARK");
    expect(screen.getByText("Struck phrase").tagName).toBe("S");
    expect(screen.getByText("Underlined phrase")).toHaveAttribute(
      "data-mark",
      "underline",
    );
    expect(screen.getByText("Circled phrase")).toHaveAttribute(
      "data-mark",
      "circle",
    );
    expect(screen.getByText("Boxed phrase")).toHaveAttribute(
      "data-mark",
      "box",
    );
  });

  it("renders MarkerTextDemo and passes axe accessibility checks", async () => {
    const { container } = render(<MarkerTextDemo />);
    expect(
      container.querySelector('[data-slot="marker-text-demo"]'),
    ).toBeInTheDocument();
    expect(await axe(container)).toHaveNoViolations();
  });
});

describe("Spoiler and SpoilerText widgets", () => {
  it("reveals hidden content on click and forwards ref", async () => {
    const user = userEvent.setup();
    const ref = createRef<HTMLSpanElement>();
    const onRevealedChange = vi.fn();

    render(
      <Spoiler
        ref={ref}
        label="Reveal secret note"
        onRevealedChange={onRevealedChange}
      >
        Secret payload
      </Spoiler>,
    );

    const trigger = screen.getByRole("button", { name: "Reveal secret note" });
    expect(ref.current).toBe(trigger);
    expect(trigger).toHaveAttribute("data-slot", "spoiler");
    expect(trigger).toHaveAttribute("data-revealed", "false");

    await user.click(trigger);
    expect(onRevealedChange).toHaveBeenCalledWith(true);
    expect(ref.current).toHaveAttribute("data-revealed", "true");
    expect(screen.getByText("Secret payload")).not.toHaveAttribute(
      "aria-hidden",
    );
  });

  it("reveals hidden content with Enter and Space keys", () => {
    const onEnterReveal = vi.fn();
    const { unmount } = render(
      <Spoiler label="Press enter" onRevealedChange={onEnterReveal}>
        Enter secret
      </Spoiler>,
    );
    fireEvent.keyDown(screen.getByRole("button", { name: "Press enter" }), {
      key: "Enter",
    });
    expect(onEnterReveal).toHaveBeenCalledWith(true);
    unmount();

    const onSpaceReveal = vi.fn();
    render(
      <Spoiler label="Press space" onRevealedChange={onSpaceReveal}>
        Space secret
      </Spoiler>,
    );
    fireEvent.keyDown(screen.getByRole("button", { name: "Press space" }), {
      key: " ",
    });
    expect(onSpaceReveal).toHaveBeenCalledWith(true);
  });

  it("supports SpoilerText specimen reveal/hide all flow and passes axe", async () => {
    const user = userEvent.setup();
    const { container } = render(<SpoilerText />);

    const spoilers = screen.getAllByRole("button", {
      name: /Hidden text/i,
    });
    expect(spoilers.length).toBeGreaterThanOrEqual(2);
    await user.click(spoilers[0]!);

    const hideAll = screen.getByRole("button", { name: /Hide all \(1\)/i });
    await user.click(hideAll);
    expect(
      screen.getAllByRole("button", { name: /Hidden text/i }),
    ).toHaveLength(spoilers.length);

    expect(await axe(container)).toHaveNoViolations();
  });
});

describe("TextHoverEffect widget", () => {
  it("renders accessible sr-only text, updates numeric radialGradient cx/cy on hover move, reveals gradient text, and supports 17 presets", async () => {
    expect(TEXT_HOVER_EFFECT_PRESETS).toHaveLength(17);
    const ref = createRef<HTMLDivElement>();
    const { container } = render(
      <MotionConfig reducedMotion="always">
        <TextHoverEffect ref={ref} text="SYSTEMS" preset="indigo" />
      </MotionConfig>,
    );

    expect(ref.current).toHaveAttribute("data-slot", "text-hover-effect");
    expect(container.querySelector(".sr-only")).toHaveTextContent("SYSTEMS");

    const svg = container.querySelector("svg")!;
    const linearGradient = svg.querySelector("linearGradient")!;
    expect(linearGradient.querySelectorAll("stop")).toHaveLength(5);

    const radialGradient = svg.querySelector("radialGradient")!;
    expect(radialGradient.getAttribute("cx")).toBe("150");
    expect(radialGradient.getAttribute("cy")).toBe("50");
    expect(radialGradient.getAttribute("r")).toBe("65");

    const revealText = svg.querySelector("text[mask]") as SVGTextElement;
    expect(revealText.style.opacity).toBe("0");
    expect(revealText.getAttribute("stroke-width")).toBe("0.6");

    vi.spyOn(svg, "getBoundingClientRect").mockReturnValue({
      x: 0,
      y: 0,
      left: 0,
      top: 0,
      right: 600,
      bottom: 200,
      width: 600,
      height: 200,
      toJSON: () => ({}),
    });

    fireEvent.mouseEnter(svg);
    expect(revealText.style.opacity).toBe("1");

    fireEvent.pointerMove(svg, { clientX: 120, clientY: 40 });
    expect(radialGradient.getAttribute("cx")).toBe("60");
    expect(radialGradient.getAttribute("cy")).toBe("20");

    fireEvent.mouseLeave(svg);
    expect(revealText.style.opacity).toBe("0");

    expect(await axe(container)).toHaveNoViolations();
  });
});

describe("TypingAnimation widget", () => {
  it("types progressively with timers and cleans up pending timeouts on unmount", () => {
    vi.useFakeTimers();
    const clearTimeoutSpy = vi.spyOn(globalThis, "clearTimeout");
    const ref = createRef<HTMLElement>();

    const { unmount } = render(
      <MotionConfig reducedMotion="user">
        <TypingAnimation ref={ref} startOnView={false} typeSpeed={50}>
          Hi
        </TypingAnimation>
      </MotionConfig>,
    );

    expect(ref.current).toHaveAttribute("data-slot", "typing-animation");
    expect(
      ref.current?.querySelector(".zen-animate-blink-cursor"),
    ).not.toBeNull();

    act(() => {
      vi.advanceTimersByTime(50);
    });
    expect(ref.current?.textContent).toContain("H");

    clearTimeoutSpy.mockClear();
    unmount();
    expect(clearTimeoutSpy).toHaveBeenCalled();

    expect(() => {
      act(() => {
        vi.advanceTimersByTime(1000);
      });
    }).not.toThrow();
  });

  it("displays full word immediately under prefers-reduced-motion", () => {
    mockReducedMotion = true;
    render(
      <MotionConfig reducedMotion="always">
        <TypingAnimation startOnView={false} words={["Instant", "Later"]} />
      </MotionConfig>,
    );
    expect(screen.getByText("Instant")).toBeInTheDocument();
  });

  it("passes axe accessibility checks", async () => {
    const { container } = render(
      <MotionConfig reducedMotion="always">
        <TypingAnimation startOnView={false}>Accessible typing</TypingAnimation>
      </MotionConfig>,
    );
    expect(await axe(container)).toHaveNoViolations();
  });
});

describe("VideoText widget", () => {
  it("renders masked video container, forwards ref, escapes XML entities, and avoids unnecessary resize listener", async () => {
    const addListenerSpy = vi.spyOn(window, "addEventListener");
    const ref = createRef<HTMLDivElement>();

    const { container, unmount } = render(
      <MotionConfig reducedMotion="always">
        <VideoText ref={ref} src="https://example.com/loop.mp4">
          R&amp;D &lt;Ops&gt;
        </VideoText>
      </MotionConfig>,
    );

    expect(ref.current).toHaveAttribute("data-slot", "video-text");
    expect(screen.getByText("R&D <Ops>")).toHaveClass("sr-only");

    const source = container.querySelector("source");
    expect(source).toHaveAttribute("src", "https://example.com/loop.mp4");

    const maskedLayer = container.querySelector(
      '[aria-hidden="true"]',
    ) as HTMLElement;
    expect(maskedLayer.style.maskImage).toContain("R%26amp%3BD");

    expect(await axe(container)).toHaveNoViolations();
    expect(addListenerSpy).not.toHaveBeenCalledWith(
      "resize",
      expect.any(Function),
    );

    unmount();
  });

  it("disables video autoPlay under prefers-reduced-motion", () => {
    mockReducedMotion = true;
    const { container } = render(
      <MotionConfig reducedMotion="always">
        <VideoText src="https://example.com/loop.mp4" autoPlay>
          FLOW
        </VideoText>
      </MotionConfig>,
    );
    const video = container.querySelector("video") as HTMLVideoElement;
    expect(video.autoplay).toBe(false);
  });
});

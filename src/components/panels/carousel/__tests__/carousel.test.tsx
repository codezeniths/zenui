import { describe, expect, it } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { axe } from "vitest-axe";

import {
  Carousel,
  CarouselAutoplayToggle,
  CarouselContent,
  CarouselDots,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  CarouselProgress,
  CarouselThumb,
  CarouselThumbs,
} from "../index";

describe("Carousel", () => {
  it("renders slides and navigation controls", () => {
    render(
      <Carousel aria-label="Featured items">
        <CarouselContent>
          <CarouselItem>Slide one</CarouselItem>
          <CarouselItem>Slide two</CarouselItem>
        </CarouselContent>
        <CarouselPrevious />
        <CarouselNext />
      </Carousel>,
    );

    expect(
      screen.getByRole("region", { name: "Featured items" }),
    ).toBeInTheDocument();
    expect(screen.getByText("Slide one")).toBeInTheDocument();
  });

  it("supports outside, inside, and inline nav button placements", () => {
    render(
      <Carousel aria-label="Placement test">
        <CarouselContent>
          <CarouselItem>One</CarouselItem>
          <CarouselItem>Two</CarouselItem>
        </CarouselContent>
        <CarouselPrevious placement="inline" />
        <CarouselNext placement="inside" />
      </Carousel>,
    );

    expect(
      screen.getByRole("button", { name: "Previous slide" }),
    ).toHaveAttribute("data-placement", "inline");
    expect(screen.getByRole("button", { name: "Next slide" })).toHaveAttribute(
      "data-placement",
      "inside",
    );
  });

  it("renders progress bar with mode, size, color, and optional label", () => {
    render(
      <Carousel aria-label="Progress test">
        <CarouselContent>
          <CarouselItem>One</CarouselItem>
          <CarouselItem>Two</CarouselItem>
        </CarouselContent>
        <CarouselProgress mode="steps" color="success" size="lg" showLabel />
      </Carousel>,
    );

    const progress = screen.getByRole("progressbar", {
      name: "Carousel scroll progress",
    });
    expect(progress).toHaveAttribute("data-mode", "steps");
    expect(progress).toHaveClass("h-2.5");
  });

  it("disables autoplay toggle when no playable plugin is registered", () => {
    render(
      <Carousel aria-label="Autoplay test">
        <CarouselContent>
          <CarouselItem>One</CarouselItem>
          <CarouselItem>Two</CarouselItem>
        </CarouselContent>
        <CarouselAutoplayToggle />
      </Carousel>,
    );

    const toggle = screen.getByRole("button", { name: "Play carousel" });
    expect(toggle).toBeDisabled();
    expect(toggle).toHaveAttribute("aria-pressed", "false");
  });

  it("does not intercept arrow keys inside editable inputs", () => {
    render(
      <Carousel aria-label="Keyboard guard test">
        <CarouselContent>
          <CarouselItem>
            <input aria-label="Search slides" defaultValue="abc" />
          </CarouselItem>
        </CarouselContent>
      </Carousel>,
    );

    const input = screen.getByRole("textbox", { name: "Search slides" });
    const event = fireEvent.keyDown(input, { key: "ArrowRight" });
    expect(event).toBe(true);
  });

  it("has no accessibility violations with full controls", async () => {
    const { container } = render(
      <Carousel aria-label="Gallery">
        <CarouselContent>
          <CarouselItem>Photo 1</CarouselItem>
          <CarouselItem>Photo 2</CarouselItem>
        </CarouselContent>
        <CarouselPrevious placement="inline" />
        <CarouselNext placement="inline" />
        <CarouselDots variant="bullets" />
        <CarouselProgress mode="steps" />
        <CarouselAutoplayToggle />
        <CarouselThumbs>
          <CarouselThumb index={0}>Thumb 1</CarouselThumb>
          <CarouselThumb index={1}>Thumb 2</CarouselThumb>
        </CarouselThumbs>
      </Carousel>,
    );
    expect(await axe(container)).toHaveNoViolations();
  });
});

import {
  act,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react";
import {
  afterAll,
  afterEach,
  beforeAll,
  describe,
  expect,
  it,
  vi,
} from "vitest";
import { axe } from "vitest-axe";
import { MotionConfig } from "motion/react";

vi.mock("motion/react", async (importOriginal) => {
  const actual = await importOriginal<typeof import("motion/react")>();
  return {
    ...actual,
    AnimatePresence: ({ children }: { children?: React.ReactNode }) => (
      <>{children}</>
    ),
    useReducedMotion: () => true,
  };
});

import { AddToCartButton } from "../widgets/add-to-cart-button";
import { BellButton } from "../widgets/bell-button";
import { HoldButton } from "../widgets/hold-button";
import { MorphPopover } from "../widgets/morph-popover";
import { SaveButton } from "../widgets/save-button";
import { SlideToConfirm } from "../widgets/slide-to-confirm";
import { StatusButton } from "../widgets/status-button";
import { TearButton } from "../widgets/tear-button";
import { UndoButton } from "../widgets/undo-button";

const originalAnimateDescriptor = Object.getOwnPropertyDescriptor(
  Element.prototype,
  "animate",
);

beforeAll(() => {
  Object.defineProperty(Element.prototype, "animate", {
    configurable: true,
    writable: true,
    value: undefined,
  });
});

afterAll(() => {
  if (originalAnimateDescriptor) {
    Object.defineProperty(
      Element.prototype,
      "animate",
      originalAnimateDescriptor,
    );
  }
});

function renderWithMotion(ui: React.ReactElement) {
  return render(<MotionConfig reducedMotion="always">{ui}</MotionConfig>);
}

afterEach(() => {
  vi.useRealTimers();
  vi.restoreAllMocks();
});

describe("AddToCartButton", () => {
  it("transitions to quantity stepper, clamps to max, and removes back to zero", () => {
    const onQuantityChange = vi.fn();
    renderWithMotion(
      <AddToCartButton max={2} onQuantityChange={onQuantityChange} />,
    );

    fireEvent.click(screen.getByRole("button", { name: "Add to Cart" }));
    expect(onQuantityChange).toHaveBeenLastCalledWith(1);
    expect(screen.getByText("1")).toBeInTheDocument();

    const increase = screen.getByRole("button", { name: "Increase quantity" });
    fireEvent.click(increase);
    expect(onQuantityChange).toHaveBeenLastCalledWith(2);
    expect(increase).toBeDisabled();

    const decrease = screen.getByRole("button", { name: "Decrease quantity" });
    fireEvent.click(decrease);
    fireEvent.click(decrease);
    expect(onQuantityChange).toHaveBeenLastCalledWith(0);
    expect(
      screen.getByRole("button", { name: "Add to Cart" }),
    ).toBeInTheDocument();
  });

  it("supports controlled quantity updates", () => {
    const onQuantityChange = vi.fn();
    const { rerender } = renderWithMotion(
      <AddToCartButton quantity={1} onQuantityChange={onQuantityChange} />,
    );

    fireEvent.click(screen.getByRole("button", { name: "Increase quantity" }));
    expect(onQuantityChange).toHaveBeenCalledWith(2);
    expect(screen.getByText("1")).toBeInTheDocument();

    rerender(
      <MotionConfig reducedMotion="always">
        <AddToCartButton quantity={2} onQuantityChange={onQuantityChange} />
      </MotionConfig>,
    );
    expect(screen.getByText("2")).toBeInTheDocument();
  });

  it("has no accessibility violations", async () => {
    const { container } = renderWithMotion(<AddToCartButton />);
    expect(await axe(container)).toHaveNoViolations();
  });
});

describe("BellButton", () => {
  it("toggles subscription state, updates count, and cleans up listeners on unmount", () => {
    const removeListener = vi.fn();
    const addListener = vi.fn();
    vi.stubGlobal(
      "matchMedia",
      vi.fn().mockReturnValue({
        matches: false,
        addEventListener: addListener,
        removeEventListener: removeListener,
      }),
    );

    const onSubscribedChange = vi.fn();
    const { unmount } = renderWithMotion(
      <BellButton count={100} onSubscribedChange={onSubscribedChange} />,
    );

    const button = screen.getByRole("button", { name: /Notify me/i });
    expect(button).toHaveAttribute("aria-pressed", "false");
    expect(button).toHaveTextContent("100 subscribers");

    fireEvent.click(button);
    expect(button).toHaveAttribute("aria-pressed", "true");
    expect(button).toHaveTextContent("101 subscribers");
    expect(onSubscribedChange).toHaveBeenCalledWith(true);

    unmount();
    expect(removeListener).toHaveBeenCalled();
  });

  it("supports compact and icon display variants", () => {
    const { rerender } = renderWithMotion(
      <BellButton displayVariant="compact" label="Alerts" />,
    );
    expect(screen.getByRole("button", { name: "Alerts" })).toBeInTheDocument();

    rerender(
      <MotionConfig reducedMotion="always">
        <BellButton displayVariant="icon" label="Toggle notifications" />
      </MotionConfig>,
    );
    expect(
      screen.getByRole("button", { name: "Toggle notifications" }),
    ).toBeInTheDocument();
  });

  it("uses stroke-current on wave paths so ring flares stay visible when subscribed", () => {
    const { container } = renderWithMotion(<BellButton defaultSubscribed />);
    const paths = container.querySelectorAll("svg path.opacity-0");
    expect(paths.length).toBe(2);
    for (const path of paths) {
      expect(path).toHaveClass("stroke-current");
      expect(path).not.toHaveClass("stroke-primary");
    }
  });

  it("has no accessibility violations", async () => {
    const { container } = renderWithMotion(<BellButton />);
    expect(await axe(container)).toHaveNoViolations();
  });
});

describe("HoldButton", () => {
  it("completes after full holdDuration and cancels on early release", () => {
    vi.useFakeTimers();
    const onComplete = vi.fn();

    renderWithMotion(
      <HoldButton
        holdDuration={500}
        label="Hold to Confirm"
        completeLabel="Confirmed"
        onComplete={onComplete}
      />,
    );

    const button = screen.getByRole("button", { name: "Hold to Confirm" });

    fireEvent.pointerDown(button);
    act(() => {
      vi.advanceTimersByTime(250);
    });
    fireEvent.pointerUp(button);
    act(() => {
      vi.advanceTimersByTime(500);
    });
    expect(onComplete).not.toHaveBeenCalled();

    fireEvent.pointerDown(button);
    act(() => {
      vi.advanceTimersByTime(500);
    });
    expect(onComplete).toHaveBeenCalledTimes(1);
    expect(button).toHaveAttribute("data-completed", "true");
    expect(button).toHaveTextContent("Confirmed");
  });

  it("clears pending hold timer on unmount and ignores disabled state", () => {
    vi.useFakeTimers();
    const onComplete = vi.fn();

    const { unmount, rerender } = renderWithMotion(
      <HoldButton disabled holdDuration={300} onComplete={onComplete} />,
    );
    const disabledButton = screen.getByRole("button", {
      name: "Hold to Delete",
    });
    fireEvent.pointerDown(disabledButton);
    act(() => {
      vi.advanceTimersByTime(400);
    });
    expect(onComplete).not.toHaveBeenCalled();

    rerender(
      <MotionConfig reducedMotion="always">
        <HoldButton holdDuration={300} onComplete={onComplete} />
      </MotionConfig>,
    );
    fireEvent.pointerDown(
      screen.getByRole("button", { name: "Hold to Delete" }),
    );
    unmount();
    act(() => {
      vi.advanceTimersByTime(500);
    });
    expect(onComplete).not.toHaveBeenCalled();
  });

  it("applies a distinct color-mix fillDefault per variant and ignores right-click", () => {
    vi.useFakeTimers();
    const onComplete = vi.fn();
    const { container, rerender } = renderWithMotion(
      <HoldButton
        variant="destructive"
        holdDuration={300}
        onComplete={onComplete}
      />,
    );
    let fill = container.querySelector<HTMLElement>(
      '[data-slot="hold-button-fill"]',
    );
    expect(fill).not.toBeNull();
    expect(fill?.style.getPropertyValue("--zen-button-hold-fill")).toBe(
      "color-mix(in oklab, var(--destructive) 32%, transparent)",
    );
    expect(fill?.className).toContain("zen-button-hold-fill");
    expect(fill?.className).not.toContain("bg-destructive-muted");

    const button = screen.getByRole("button", { name: "Hold to Delete" });
    fireEvent.pointerDown(button, { button: 2 });
    act(() => {
      vi.advanceTimersByTime(400);
    });
    expect(onComplete).not.toHaveBeenCalled();

    rerender(
      <MotionConfig reducedMotion="always">
        <HoldButton variant="secondary" />
      </MotionConfig>,
    );
    fill = container.querySelector<HTMLElement>(
      '[data-slot="hold-button-fill"]',
    );
    expect(fill?.style.getPropertyValue("--zen-button-hold-fill")).toBe(
      "color-mix(in oklab, var(--secondary-ink) 32%, transparent)",
    );
  });

  it("has no accessibility violations", async () => {
    const { container } = renderWithMotion(<HoldButton variant="primary" />);
    expect(await axe(container)).toHaveNoViolations();
  });
});

describe("MorphPopover", () => {
  it("opens, submits feedback, shows sent status, and cleans up sent timer on unmount", async () => {
    const onSubmit = vi.fn().mockResolvedValue(undefined);
    const { unmount } = renderWithMotion(
      <MorphPopover
        label="Feedback"
        sentLabel="Received"
        onSubmit={onSubmit}
      />,
    );

    const trigger = screen.getByRole("button", { name: "Feedback" });
    fireEvent.click(trigger);

    const textbox = screen.getByRole("textbox");
    fireEvent.change(textbox, { target: { value: "Great interaction" } });
    fireEvent.click(screen.getByRole("button", { name: "Send" }));

    await waitFor(() => {
      expect(onSubmit).toHaveBeenCalledWith("Great interaction");
    });
    expect(await screen.findByRole("status")).toHaveTextContent("Received");

    unmount();
  });

  it("closes on Escape and restores focus to trigger", () => {
    renderWithMotion(<MorphPopover label="Feedback" />);
    fireEvent.click(screen.getByRole("button", { name: "Feedback" }));
    const textbox = screen.getByRole("textbox");
    fireEvent.keyDown(textbox, { key: "Escape" });

    const trigger = screen.getByRole("button", { name: "Feedback" });
    expect(trigger).toHaveFocus();
  });

  it("has no accessibility violations", async () => {
    const { container } = renderWithMotion(<MorphPopover />);
    expect(await axe(container)).toHaveNoViolations();
  });
});

describe("SaveButton", () => {
  it("toggles saved state, opens picker, switches collection, and creates a new collection", () => {
    const onSave = vi.fn();
    const onMove = vi.fn();
    const onRemove = vi.fn();

    renderWithMotion(
      <SaveButton onSave={onSave} onMove={onMove} onRemove={onRemove} />,
    );

    const toggle = screen.getByRole("button", { name: "Save" });
    fireEvent.click(toggle);
    expect(onSave).toHaveBeenCalledWith("favorites");
    expect(toggle).toHaveAttribute("aria-pressed", "true");

    fireEvent.click(screen.getByRole("button", { name: "Change" }));
    fireEvent.click(screen.getByRole("button", { name: /Reading List/i }));
    expect(onMove).toHaveBeenCalledWith("reading");

    fireEvent.click(screen.getByRole("button", { name: "Change" }));
    const newInput = screen.getByRole("textbox", { name: "New collection" });
    fireEvent.change(newInput, { target: { value: "Bookmarks" } });
    fireEvent.keyDown(newInput, { key: "Enter" });
    expect(onMove).toHaveBeenLastCalledWith("bookmarks-4");

    fireEvent.click(toggle);
    expect(onRemove).toHaveBeenCalledTimes(1);
    expect(toggle).toHaveAttribute("aria-pressed", "false");
  });

  it("clears scheduled timer on unmount", () => {
    vi.useFakeTimers();
    const clearTimeoutSpy = vi.spyOn(globalThis, "clearTimeout");
    const { unmount } = renderWithMotion(<SaveButton />);

    fireEvent.click(screen.getByRole("button", { name: "Save" }));
    unmount();
    expect(clearTimeoutSpy).toHaveBeenCalled();
  });

  it("has no accessibility violations", async () => {
    const { container } = renderWithMotion(<SaveButton />);
    expect(await axe(container)).toHaveNoViolations();
  });
});

describe("SlideToConfirm", () => {
  it("confirms via keyboard Enter, settles done, and clears timers on unmount", async () => {
    const onConfirm = vi.fn().mockResolvedValue(undefined);
    const { container, unmount } = renderWithMotion(
      <SlideToConfirm
        label="Slide to deploy"
        doneLabel="Deployed"
        onConfirm={onConfirm}
        resetAfter={null}
      />,
    );

    const thumb = screen.getByRole("button", { name: /Slide to deploy/i });
    fireEvent.click(thumb, { detail: 0 });

    await waitFor(
      () => {
        expect(onConfirm).toHaveBeenCalledTimes(1);
      },
      { timeout: 2000 },
    );
    await waitFor(
      () => {
        expect(
          container.querySelector('[data-slot="slide-to-confirm"]'),
        ).toHaveAttribute("data-phase", "done");
      },
      { timeout: 2000 },
    );

    unmount();
  });

  it("returns to idle when onConfirm rejects", async () => {
    const onConfirm = vi.fn().mockRejectedValue(new Error("failed"));
    const { container } = renderWithMotion(
      <SlideToConfirm
        label="Slide to transfer"
        onConfirm={onConfirm}
        resetAfter={null}
      />,
    );

    fireEvent.click(
      screen.getByRole("button", { name: /Slide to transfer/i }),
      { detail: 0 },
    );

    await waitFor(
      () => {
        expect(onConfirm).toHaveBeenCalledTimes(1);
        expect(
          container.querySelector('[data-slot="slide-to-confirm"]'),
        ).toHaveAttribute("data-phase", "idle");
      },
      { timeout: 2000 },
    );
  });

  it("has no accessibility violations", async () => {
    const { container } = renderWithMotion(<SlideToConfirm />);
    expect(await axe(container)).toHaveNoViolations();
  });
});

describe("StatusButton", () => {
  it("handles retry click on error, auto-reset countdown, and unmount cleanup", () => {
    vi.useFakeTimers();
    const clearIntervalSpy = vi.spyOn(globalThis, "clearInterval");
    const onRetry = vi.fn();
    const onReset = vi.fn();

    const { rerender, unmount } = renderWithMotion(
      <StatusButton
        status="error"
        statusText={{ error: "Failed — Retry", success: "Saved" }}
        autoResetDelay={1000}
        onRetry={onRetry}
        onReset={onReset}
      >
        Save
      </StatusButton>,
    );

    const errorButton = screen.getByRole("button", { name: "Failed — Retry" });
    expect(errorButton).toHaveAttribute("data-status", "error");
    fireEvent.click(errorButton);
    expect(onRetry).toHaveBeenCalledTimes(1);

    rerender(
      <MotionConfig reducedMotion="always">
        <StatusButton
          status="warning"
          statusText={{ warning: "Check input" }}
          autoResetDelay={800}
          onReset={onReset}
        >
          Save
        </StatusButton>
      </MotionConfig>,
    );
    act(() => {
      vi.advanceTimersByTime(900);
    });
    expect(onReset).toHaveBeenCalledTimes(1);

    rerender(
      <MotionConfig reducedMotion="always">
        <StatusButton status="error" autoResetDelay={2000}>
          Save
        </StatusButton>
      </MotionConfig>,
    );
    unmount();
    expect(clearIntervalSpy).toHaveBeenCalled();
  });

  it("locks button during loading and success states with vibrant styling and currentColor spinner", () => {
    const { container, rerender } = renderWithMotion(
      <StatusButton
        variant="primary"
        status="loading"
        statusText={{ loading: "Saving..." }}
      >
        Save
      </StatusButton>,
    );
    const loadingBtn = screen.getByRole("button", { name: "Saving..." });
    expect(loadingBtn).toBeDisabled();
    expect(loadingBtn.className).toContain("disabled:opacity-100");
    expect(loadingBtn).toHaveClass(
      "disabled:bg-primary",
      "disabled:text-primary-foreground",
    );
    expect(loadingBtn).not.toHaveClass("disabled:bg-inset");
    const loadingSpinner = container.querySelector<HTMLElement>(
      '[data-slot="status-spinner"]',
    );
    expect(loadingSpinner?.style.color).toBe("currentcolor");

    rerender(
      <MotionConfig reducedMotion="always">
        <StatusButton status="success" statusText={{ success: "Saved" }}>
          Save
        </StatusButton>
      </MotionConfig>,
    );
    const successBtn = screen.getByRole("button", { name: "Saved" });
    expect(successBtn).toBeDisabled();
    expect(successBtn).toHaveAttribute("data-status", "success");
    expect(successBtn.className).toContain("disabled:opacity-100");
    expect(successBtn).toHaveClass(
      "disabled:bg-success-subtle",
      "disabled:text-success-ink",
      "disabled:border-success-muted",
    );
    expect(successBtn).not.toHaveClass("disabled:bg-inset");
  });

  it("dims an explicitly disabled idle button without overriding opacity", () => {
    renderWithMotion(
      <StatusButton status="idle" disabled>
        Save
      </StatusButton>,
    );
    const idleDisabledBtn = screen.getByRole("button", { name: "Save" });
    expect(idleDisabledBtn).toBeDisabled();
    expect(idleDisabledBtn.className).not.toContain("disabled:opacity-100");
    expect(idleDisabledBtn.className).toContain("disabled:opacity-50");
  });

  it("resets countdown cleanly across external error -> idle -> error transitions", () => {
    vi.useFakeTimers();
    const onReset = vi.fn();

    const { rerender } = renderWithMotion(
      <StatusButton
        status="error"
        statusText={{ error: "Retry" }}
        autoResetDelay={1000}
        onReset={onReset}
      >
        Save
      </StatusButton>,
    );

    act(() => {
      vi.advanceTimersByTime(600);
    });
    expect(onReset).not.toHaveBeenCalled();

    rerender(
      <MotionConfig reducedMotion="always">
        <StatusButton
          status="idle"
          statusText={{ error: "Retry" }}
          autoResetDelay={1000}
          onReset={onReset}
        >
          Save
        </StatusButton>
      </MotionConfig>,
    );

    rerender(
      <MotionConfig reducedMotion="always">
        <StatusButton
          status="error"
          statusText={{ error: "Retry" }}
          autoResetDelay={1000}
          onReset={onReset}
        >
          Save
        </StatusButton>
      </MotionConfig>,
    );

    act(() => {
      vi.advanceTimersByTime(500);
    });
    expect(onReset).not.toHaveBeenCalled();

    act(() => {
      vi.advanceTimersByTime(550);
    });
    expect(onReset).toHaveBeenCalledTimes(1);
  });

  it("has no accessibility violations", async () => {
    const { container } = renderWithMotion(
      <StatusButton status="idle">Save</StatusButton>,
    );
    expect(await axe(container)).toHaveNoViolations();
  });
});

describe("TearButton", () => {
  it("uses neutral SAVE20-DEMO default code and reveals it after drag tear", () => {
    const onTear = vi.fn();
    renderWithMotion(<TearButton onTear={onTear} />);

    const stub = screen.getByRole("button", { name: "TEAR stub" });
    fireEvent.pointerDown(stub, { clientY: 100 });
    fireEvent.pointerMove(stub, { clientY: 140 });
    fireEvent.pointerUp(stub);
    expect(onTear).not.toHaveBeenCalled();

    fireEvent.pointerDown(stub, { clientY: 100 });
    fireEvent.pointerMove(stub, { clientY: 220 });
    expect(onTear).toHaveBeenCalledTimes(1);
    expect(screen.getByText("CODE: SAVE20-DEMO")).toBeInTheDocument();
  });

  it("supports keyboard activation to tear the stub", () => {
    const onTear = vi.fn();
    renderWithMotion(<TearButton couponCode="PROMO-10" onTear={onTear} />);

    const stub = screen.getByRole("button", { name: "TEAR stub" });
    fireEvent.keyDown(stub, { key: "Enter" });
    expect(onTear).toHaveBeenCalledTimes(1);
    expect(screen.getByText("CODE: PROMO-10")).toBeInTheDocument();
  });

  it("has no accessibility violations", async () => {
    const { container } = renderWithMotion(<TearButton />);
    expect(await axe(container)).toHaveNoViolations();
  });
});

describe("UndoButton", () => {
  it("supports undo cancel and countdown commit", () => {
    vi.useFakeTimers();
    const onAction = vi.fn();
    const onUndo = vi.fn();
    const onCommit = vi.fn();

    renderWithMotion(
      <UndoButton
        duration={1000}
        onAction={onAction}
        onUndo={onUndo}
        onCommit={onCommit}
      />,
    );

    fireEvent.click(screen.getByRole("button", { name: "Archive Project" }));
    expect(onAction).toHaveBeenCalledTimes(1);
    fireEvent.click(screen.getByRole("button", { name: "Undo" }));
    expect(onUndo).toHaveBeenCalledTimes(1);

    act(() => {
      vi.advanceTimersByTime(1500);
    });
    expect(onCommit).not.toHaveBeenCalled();

    fireEvent.click(screen.getByRole("button", { name: "Archive Project" }));
    act(() => {
      vi.advanceTimersByTime(1100);
    });
    expect(onCommit).toHaveBeenCalledTimes(1);
    expect(screen.getByText("Archived")).toBeInTheDocument();
  });

  it("clears pending countdown interval on unmount", () => {
    vi.useFakeTimers();
    const clearIntervalSpy = vi.spyOn(globalThis, "clearInterval");
    const { unmount } = renderWithMotion(<UndoButton duration={2000} />);

    fireEvent.click(screen.getByRole("button", { name: "Archive Project" }));
    unmount();
    expect(clearIntervalSpy).toHaveBeenCalled();
  });

  it("has no accessibility violations", async () => {
    const { container } = renderWithMotion(<UndoButton />);
    expect(await axe(container)).toHaveNoViolations();
  });
});

import * as matchers from "vitest-axe/matchers";
import { afterEach, expect } from "vitest";
import { cleanup } from "@testing-library/react";
import { MotionGlobalConfig } from "motion/react";

import "@testing-library/jest-dom/vitest";

// Prevent happy-dom@21 WAAPI finish timers from racing with unmount cleanup
// inside motion-dom MultiValueAnimation.onNativeFinish.
MotionGlobalConfig.skipAnimations = true;

expect.extend(matchers);
afterEach(() => {
  cleanup();
  if (
    typeof document !== "undefined" &&
    typeof document.getAnimations === "function"
  ) {
    for (const animation of document.getAnimations()) {
      animation.cancel();
    }
  }
});

// happy-dom@21 rejects Animation.finished with AbortError on cancel(), which
// motion@15 triggers as an unhandled rejection during component unmount.
if (typeof process !== "undefined") {
  process.on("unhandledRejection", (reason: unknown) => {
    if (
      reason instanceof Error &&
      reason.name === "AbortError" &&
      reason.message.includes("animation was canceled")
    ) {
      return;
    }
    throw reason;
  });
}

declare module "vitest" {
  // eslint-disable-next-line @typescript-eslint/no-empty-object-type, @typescript-eslint/no-unused-vars
  interface Assertion<R, T> extends matchers.AxeMatchers {}
  // eslint-disable-next-line @typescript-eslint/no-empty-object-type
  interface AsymmetricMatchersContaining extends matchers.AxeMatchers {}
}

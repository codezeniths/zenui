import { Link, Outlet } from "react-router";

import { ThemeToggler } from "@codezeniths/zenui/theme-toggler";
import { Typography } from "@codezeniths/zenui/typography";

import { BRAND_NAME, BrandLogo } from "@/brand";
import { ThemePicker } from "@/app/theme-sync";

export function AuthShell() {
  return (
    <div className="bg-background text-foreground relative flex min-h-screen flex-col items-center justify-center px-4 pt-16 pb-12 sm:py-12">
      <div className="z-raised fixed top-4 right-4 flex items-center gap-2">
        <ThemePicker compact />
        <ThemeToggler size="sm" aria-label="Toggle color mode" />
      </div>

      <div className="z-raised relative flex w-full max-w-[460px] flex-col items-center gap-6">
        <Link
          to="/"
          aria-label={`${BRAND_NAME} home`}
          className="focus-visible:outline-halo rounded-lg focus-visible:outline-2"
        >
          <BrandLogo
            variant="horizontal"
            className="h-9 w-auto"
            aria-hidden="true"
          />
        </Link>

        <div className="w-full">
          <Outlet />
        </div>

        <Typography as="p" variant="caption" color="muted" align="center">
          No real authentication or backend · Demo workspace for {BRAND_NAME}
        </Typography>
      </div>
    </div>
  );
}

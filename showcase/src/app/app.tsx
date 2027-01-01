import {
  completeNavigationProgress,
  NavigationProgressBar,
  startNavigationProgress,
} from "@codezeniths/zenui/navigation-progress-bar";
import { RouterProvider } from "react-router";
import { Toaster } from "@codezeniths/zenui/toast";
import { useEffect } from "react";

import { router } from "@/app/router";
import { ShowcaseThemeProvider } from "@/app/theme-sync";

function RouteProgress() {
  useEffect(() => {
    const unsubscribe = router.subscribe((state) => {
      if (state.navigation.state === "loading") {
        startNavigationProgress();
      } else {
        completeNavigationProgress();
      }
    });
    return () => {
      unsubscribe();
    };
  }, []);

  return <NavigationProgressBar />;
}

export function App() {
  return (
    <ShowcaseThemeProvider>
      <RouteProgress />
      <RouterProvider router={router} />
      <Toaster />
    </ShowcaseThemeProvider>
  );
}

import { useEffect, useRef } from "react";
import { useRouterState } from "@tanstack/react-router";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function RouteFocusManager() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const isFirstRender = useRef(true);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    const main = document.getElementById("main-content");
    if (main) {
      main.focus({ preventScroll: true });
    }

    const timer = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 120);

    return () => window.clearTimeout(timer);
  }, [pathname]);

  return null;
}

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { shirtReady } from "@/lib/shirtReady";

const WORDMARK = [..."ComfortCo."];
/** Never hold a visitor longer than this for the 3D shirt. */
const MAX_WAIT_MS = 5000;
const EXIT_MS = 1100;
const EXIT_EASE = "cubic-bezier(0.76, 0, 0.24, 1)";

/**
 * Runs in <head> before first paint. The intro plays on every full load of the
 * homepage; other pages skip it without a flash.
 */
export const INTRO_SKIP_SCRIPT = `document.documentElement.dataset[location.pathname==="/"?"intro":"skipIntro"]=""`;

const useIsomorphicLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

const wait = (ms: number) => new Promise<void>((resolve) => window.setTimeout(resolve, ms));

/**
 * The letters animate in CSS (styles.css, "Intro"), so they start with the first
 * paint and stay smooth while the page and 3D shirt load behind them.
 */
export function SitePreloader() {
  const [done, setDone] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const wordRef = useRef<HTMLSpanElement>(null);
  const leavingRef = useRef(false);

  const leave = useCallback(async () => {
    const panel = panelRef.current;
    const word = wordRef.current;
    if (!panel || !word || leavingRef.current) return;
    leavingRef.current = true;
    // A refresh further down the page still opens on the shirt
    window.scrollTo({ top: 0, behavior: "instant" });

    const finish = () => {
      delete document.documentElement.dataset.intro;
      setDone(true);
    };
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return finish();

    // The wordmark flies onto the header logo while the panel is drawn up past it.
    const logo = document.querySelector("[data-site-logo]")?.getBoundingClientRect();
    const from = word.getBoundingClientRect();
    const options: KeyframeAnimationOptions = {
      duration: EXIT_MS,
      easing: EXIT_EASE,
      fill: "forwards",
    };
    if (logo) {
      const x = logo.left + logo.width / 2 - (from.left + from.width / 2);
      const y = logo.top + logo.height / 2 - (from.top + from.height / 2);
      word.animate(
        { transform: ["none", `translate(${x}px, ${y}px) scale(${logo.width / from.width})`] },
        { ...options, duration: EXIT_MS * 0.8 },
      );
    }
    const lift = panel.animate(
      { clipPath: ["inset(0 0 0% 0)", "inset(0 0 100% 0)"] },
      { ...options, delay: EXIT_MS * 0.2 },
    );
    // Let the first colour name start rising as the panel clears it
    window.setTimeout(() => delete document.documentElement.dataset.intro, EXIT_MS * 0.65);
    await lift.finished.catch(() => undefined);
    finish();
  }, []);

  useIsomorphicLayoutEffect(() => {
    if (!("intro" in document.documentElement.dataset)) setDone(true);
  }, []);

  useEffect(() => {
    const panel = panelRef.current;
    if (done || !panel) return;

    const letters = panel.getAnimations({ subtree: true }).map((animation) => animation.finished);
    void Promise.all([
      Promise.allSettled(letters),
      Promise.race([shirtReady, wait(MAX_WAIT_MS)]),
    ]).then(leave);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") void leave();
    };
    // Hold the page still underneath
    const hold = (event: Event) => {
      event.preventDefault();
      event.stopPropagation();
    };
    window.addEventListener("keydown", onKeyDown);
    panel.addEventListener("wheel", hold, { passive: false });
    panel.addEventListener("touchmove", hold, { passive: false });
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      panel.removeEventListener("wheel", hold);
      panel.removeEventListener("touchmove", hold);
    };
  }, [done, leave]);

  if (done) return null;

  return (
    <div
      ref={panelRef}
      data-tone="moss"
      className="site-intro fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-background text-foreground select-none"
    >
      <span role="status" className="sr-only">
        Loading ComfortCo.
      </span>
      <span
        ref={wordRef}
        aria-hidden="true"
        className="intro-word font-serif text-[17vw] leading-none tracking-[-0.02em] whitespace-nowrap will-change-transform md:text-[13vw]"
      >
        {WORDMARK.map((letter, index) => (
          <span
            key={index}
            className="intro-letter"
            style={{ "--i": index } as React.CSSProperties}
          >
            <span className="intro-ripple">{letter}</span>
          </span>
        ))}
      </span>
      <button
        type="button"
        onClick={() => void leave()}
        className="absolute right-4 bottom-4 h-11 px-4 text-sm text-muted-foreground hover:text-foreground cursor-pointer md:right-10 md:bottom-8"
      >
        Skip intro
      </button>
    </div>
  );
}

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";

type Phase = "enter" | "connect" | "done";

export function SitePreloader() {
  const [phase, setPhase] = useState<Phase>("enter");
  const prefersReducedMotion = useReducedMotion();

  // Escape key dismisses early
  useEffect(() => {
    if (phase === "done") return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setPhase("done");
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [phase]);

  // Choreograph Beat 1 (enter) -> Beat 2 (connect into background watermark) -> Beat 3 (unmount)
  useEffect(() => {
    if (phase === "done") return;

    if (prefersReducedMotion) {
      const t = window.setTimeout(() => setPhase("done"), 300);
      return () => window.clearTimeout(t);
    }

    const connectTimer = window.setTimeout(() => setPhase("connect"), 780);
    const doneTimer = window.setTimeout(() => setPhase("done"), 1620);

    return () => {
      window.clearTimeout(connectTimer);
      window.clearTimeout(doneTimer);
    };
  }, [phase, prefersReducedMotion]);

  if (phase === "done") return null;

  const isConnecting = phase === "connect";

  return (
    <div
      role="status"
      aria-label="Loading ComfortCo."
      className={`fixed inset-0 z-[100] flex h-[100dvh] w-full items-center justify-center overflow-hidden select-none ${
        isConnecting ? "pointer-events-none" : ""
      }`}
    >
      {/* Matching Warm Studio Chalk Backdrop (fades away during Beat 2 to unveil 3D shirt) */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 1 }}
        animate={{ opacity: isConnecting ? 0 : 1 }}
        transition={{
          duration: prefersReducedMotion ? 0.25 : 0.65,
          delay: isConnecting && !prefersReducedMotion ? 0.12 : 0,
          ease: [0.4, 0, 0.2, 1],
        }}
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 68% 62% at 54% 48%, oklch(0.99 0.004 85) 0%, oklch(0.962 0.008 85) 55%, oklch(0.935 0.010 85) 100%)",
        }}
      />

      {/* Pure Editorial Wordmark expanding into the exact 16vw background watermark */}
      <motion.span
        initial={
          prefersReducedMotion
            ? { opacity: 1, scale: 0.42, y: 0 }
            : { opacity: 0, scale: 0.36, y: 16 }
        }
        animate={
          isConnecting ? { opacity: 0.035, scale: 1, y: 0 } : { opacity: 1, scale: 0.42, y: 0 }
        }
        transition={
          isConnecting
            ? { duration: 0.8, ease: [0.76, 0, 0.24, 1] }
            : { duration: 0.72, ease: [0.22, 1, 0.36, 1] }
        }
        className="relative z-10 font-serif text-[18vw] md:text-[16vw] leading-none tracking-[-0.04em] text-foreground whitespace-nowrap will-change-transform"
      >
        ComfortCo.
      </motion.span>
    </div>
  );
}

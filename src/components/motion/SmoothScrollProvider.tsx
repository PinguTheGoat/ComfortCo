import { useEffect, useState, type ReactNode } from "react";
import { MotionConfig } from "motion/react";
import { ReactLenis, useLenis } from "lenis/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

function LenisGsapBridge() {
  const lenis = useLenis();

  useEffect(() => {
    if (!lenis) return;

    const unsubscribeScroll = lenis.on("scroll", ScrollTrigger.update);
    const update = (time: number) => {
      lenis.raf(time * 1000);
    };

    // Prioritised: everything else on the ticker should read this frame's scroll
    gsap.ticker.add(update, false, true);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(update);
      unsubscribeScroll();
    };
  }, [lenis]);

  return null;
}

export function SmoothScrollProvider({ children }: { children: ReactNode }) {
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => setReducedMotion(mediaQuery.matches);
    updatePreference();
    mediaQuery.addEventListener("change", updatePreference);
    return () => mediaQuery.removeEventListener("change", updatePreference);
  }, []);

  if (reducedMotion) {
    return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
  }

  return (
    <MotionConfig reducedMotion="user">
      <ReactLenis
        root
        autoRaf={false}
        options={{
          autoRaf: false,
          lerp: 0.12,
          smoothWheel: true,
        }}
      >
        <LenisGsapBridge />
        {children}
      </ReactLenis>
    </MotionConfig>
  );
}

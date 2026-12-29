import { useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { GarmentShirtCanvas } from "@/components/three/GarmentShirtCanvas";
import { formatPrice } from "@/constants";
import { useCart } from "@/contexts/cart-context";
import { SHIRT_POSES, SHIRT_SCENES } from "./shirtScenes";

if (typeof window !== "undefined") {
  gsap.registerPlugin(useGSAP, ScrollTrigger);
}

const LAST = SHIRT_SCENES.length - 1;

/** Landscape screens with room beside the shirt; matches the `wide` variant in styles.css. */
const WIDE_QUERY = "(min-width: 768px) and (min-aspect-ratio: 5/4)";
/** Half the width of the shirt's body, as a share of the screen height. */
const SHIRT_HALF_WIDTH = 0.225;

/** Above the 3D canvas (z-10), below the controls (z-30). */
const IN_FRONT = 20;

interface ShirtStageProps {
  onSceneChange: (index: number) => void;
  /** False once the stage starts scrolling away with the page. */
  onHeldChange: (held: boolean) => void;
}

export function ShirtStage({ onSceneChange, onHeldChange }: ShirtStageProps) {
  const trackRef = useRef<HTMLElement>(null);
  const progressRef = useRef(0);
  const [active, setActive] = useState(0);
  const { addItem } = useCart();

  useGSAP(
    () => {
      let current = 0;
      ScrollTrigger.create({
        trigger: trackRef.current,
        start: "top top",
        end: "bottom bottom",
        onLeave: () => {
          onHeldChange(false);
        },
        onEnterBack: () => {
          onHeldChange(true);
        },
        onUpdate: ({ progress }) => {
          progressRef.current = progress;
          const next = Math.round(progress * LAST);
          if (next === current) return;
          current = next;
          setActive(next);
          onSceneChange(next);
        },
      });

      const words = gsap.utils.toArray<HTMLElement>("[data-word]", trackRef.current);
      const letters = words.map((word) => word.querySelectorAll("[data-letter]"));
      const scenes = gsap.utils.toArray<HTMLElement>("[data-scene]", trackRef.current);
      const halves = words.map((word) => gsap.utils.toArray<HTMLElement>("[data-half]", word));

      /** How far each half slides so its inner edge meets the shirt. */
      const partBy = (index: number, side: 0 | 1) => {
        if (!window.matchMedia(WIDE_QUERY).matches) return 0;
        const [left, right] = halves[index];
        const seam = (left.offsetWidth - right.offsetWidth) / 2;
        const edge = window.innerHeight * SHIRT_HALF_WIDTH;
        return side === 0 ? -(edge + seam) : edge - seam;
      };
      // The first name plays its opening in CSS, after the intro
      const measureFirst = () =>
        halves[0].forEach((half, side) =>
          half.style.setProperty("--join", `${-partBy(0, side as 0 | 1)}px`),
        );
      measureFirst();
      ScrollTrigger.addEventListener("refreshInit", measureFirst);
      let mounted = true;
      void document.fonts.ready.then(() => mounted && ScrollTrigger.refresh());

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // One unit of timeline per colour, scrubbed by the scroll
        const timeline = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: trackRef.current,
            start: "top top",
            end: "bottom bottom",
            scrub: true,
            invalidateOnRefresh: true,
          },
        });
        words.forEach((word, i) => {
          // Drifts the whole time it is on screen, so it is never frozen
          timeline.fromTo(
            word,
            { xPercent: i === 0 ? 0 : 1.5 },
            { xPercent: -1.5, duration: i === 0 || i === LAST ? 0.5 : 1 },
            Math.max(0, i - 0.5),
          );
          if (i > 0) {
            timeline.fromTo(
              letters[i],
              { y: 0, yPercent: 105, rotation: 8 },
              { yPercent: 0, rotation: 0, duration: 0.2, stagger: 0.025, ease: "power3.out" },
              i - 0.52,
            );
          }
          if (i > 0) {
            // Arrives in front of the shirt and slips behind once it no longer touches it.
            // Without room at the sides, it does that by lifting clear of the collar.
            const lift = (share: number) => () =>
              window.matchMedia(WIDE_QUERY).matches ? 0 : window.innerHeight * share;
            timeline
              .set(scenes[i], { zIndex: IN_FRONT }, i - 0.53)
              .fromTo(
                scenes[i],
                { y: lift(0.24) },
                { y: lift(-0.05), duration: 0.2, ease: "power2.inOut" },
                i - 0.28,
              )
              .set(scenes[i], { zIndex: 0 }, i - 0.05)
              .to(scenes[i], { y: 0, duration: 0.1, ease: "power2.out" }, i - 0.05);
          }
          halves[i].forEach((half, side) => {
            const parted = () => partBy(i, side as 0 | 1);
            if (i > 0) {
              // Arrives whole, then the shirt pushes it open
              timeline.fromTo(
                half,
                { x: 0 },
                { x: parted, duration: 0.23, ease: "power2.inOut" },
                i - 0.28,
              );
            }
            if (i < LAST) {
              timeline.fromTo(
                half,
                { x: parted },
                { x: 0, duration: 0.22, ease: "power2.in", immediateRender: i === 0 },
                i + 0.16,
              );
            }
          });
          if (i < LAST) {
            timeline.to(
              letters[i],
              { yPercent: -105, rotation: -8, duration: 0.18, stagger: 0.03, ease: "power2.in" },
              i + 0.22,
            );
          }
        });
        timeline.set({}, {}, LAST);

        // The last name leaves the same way as the stage scrolls off
        gsap.fromTo(
          letters[LAST],
          { yPercent: 0, rotation: 0 },
          {
            yPercent: -105,
            rotation: -8,
            stagger: 0.12,
            ease: "power2.in",
            immediateRender: false,
            scrollTrigger: {
              trigger: trackRef.current,
              start: "bottom bottom",
              end: "bottom 60%",
              scrub: true,
            },
          },
        );
      });

      mm.add("(prefers-reduced-motion: reduce)", () => {
        const show = (index: number) =>
          letters.forEach((set, i) => gsap.set(set, { y: 0, yPercent: i === index ? 0 : 105 }));
        const part = () =>
          halves.forEach((pair, i) =>
            pair.forEach((half, side) => gsap.set(half, { x: partBy(i, side as 0 | 1) })),
          );
        show(0);
        part();
        ScrollTrigger.create({
          onRefresh: part,
          trigger: trackRef.current,
          start: "top top",
          end: "bottom bottom",
          onUpdate: ({ progress }) => show(Math.round(progress * LAST)),
        });
      });

      return () => {
        mounted = false;
        ScrollTrigger.removeEventListener("refreshInit", measureFirst);
      };
    },
    { scope: trackRef, dependencies: [onSceneChange, onHeldChange] },
  );

  const goToScene = (index: number) => {
    const track = trackRef.current;
    if (!track) return;
    const start = track.getBoundingClientRect().top + window.scrollY;
    const distance = track.offsetHeight - window.innerHeight;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({
      top: start + (index / LAST) * distance,
      behavior: reduced ? "auto" : "smooth",
    });
  };

  const { product, line } = SHIRT_SCENES[active];

  const addSize = (size: string) => {
    addItem({
      slug: product.slug,
      name: product.name,
      price: product.price,
      size,
      colorName: product.colorName,
      image: product.image,
    });
  };

  return (
    <section ref={trackRef} aria-labelledby="stage-heading" className="relative h-[380dvh]">
      <div className="sticky top-0 h-[100dvh] overflow-hidden">
        {/* Colour names: each passes from in front of the shirt to behind it */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 select-none">
          {SHIRT_SCENES.map((scene, index) => (
            <div
              key={scene.word}
              data-scene
              data-tone={scene.tone}
              className={`${index === 0 ? "stage-pass " : ""}absolute inset-0 z-0 flex items-start justify-center pt-[12dvh] font-serif text-[43vw] leading-none font-light tracking-[-0.06em] text-foreground md:pt-[8dvh] md:text-[32vw] wide:items-end wide:pt-0 wide:pb-[calc(19dvh-0.23em)] wide:text-[min(calc((45vw-22.5vh)/var(--half-em)),54vh)]`}
              style={{ "--half-em": scene.halfEm } as React.CSSProperties}
            >
              {/* Clips top and bottom only, so letters rise from and leave through a straight edge */}
              <span
                data-word
                className="flex whitespace-nowrap will-change-transform [clip-path:inset(0_-100%)]"
              >
                {[scene.word.slice(0, 2), scene.word.slice(2)].map((half, side) => (
                  <span key={side} data-half className="inline-block will-change-transform">
                    <span className={index === 0 ? "stage-part" : undefined}>
                      {[...half].map((letter, i) => (
                        <span
                          key={i}
                          data-letter
                          className="inline-block will-change-transform"
                          style={index === 0 ? undefined : { transform: "translateY(105%)" }}
                        >
                          <span
                            className={index === 0 ? "stage-rise" : undefined}
                            style={{ "--i": side * 2 + i } as React.CSSProperties}
                          >
                            {letter}
                          </span>
                        </span>
                      ))}
                    </span>
                  </span>
                ))}
              </span>
            </div>
          ))}
        </div>

        <div className="absolute inset-0 z-10">
          <GarmentShirtCanvas
            scrollProgressRef={progressRef}
            manualColorIndex={active}
            chapters={SHIRT_POSES}
          />
        </div>

        {/* Colour stops, doubling as the scroll position */}
        <div
          role="group"
          aria-label="Tee colour"
          className="absolute top-1/2 right-2 z-30 flex -translate-y-1/2 flex-col md:right-8"
        >
          {SHIRT_SCENES.map((scene, index) => (
            <button
              key={scene.word}
              type="button"
              onClick={() => goToScene(index)}
              aria-label={scene.product.colorName}
              aria-pressed={index === active}
              className="group flex size-11 items-center justify-center cursor-pointer"
            >
              <span
                className="size-3.5 rounded-full border border-foreground/40 transition-transform duration-300 group-hover:scale-125 group-aria-pressed:scale-[1.7] group-aria-pressed:border-foreground"
                style={{ backgroundColor: scene.product.colorHex }}
              />
            </button>
          ))}
        </div>

        <div className="tone-fade pointer-events-none absolute inset-x-0 bottom-0 z-30 flex flex-col gap-4 bg-linear-to-t from-background from-60% to-transparent px-6 pt-20 pb-7 md:bg-none md:pt-0 md:flex-row md:items-end md:justify-between md:px-12 md:pb-10">
          <div>
            <h1 id="stage-heading" className="text-lg font-medium text-foreground">
              <Link
                to="/product/$slug"
                params={{ slug: product.slug }}
                className="pointer-events-auto underline-offset-4 hover:underline"
              >
                {product.name} in {SHIRT_SCENES[active].word}, {formatPrice(product.price)}
              </Link>
            </h1>
            <p className="mt-0.5 overflow-hidden text-base text-foreground">
              <span key={active} className="line-rise">
                {line}
              </span>
            </p>
          </div>

          <div
            role="group"
            aria-label={`Add ${product.name} in ${product.colorName} to bag`}
            className="pointer-events-auto flex items-center gap-3"
          >
            <span className="text-sm text-foreground">Add to bag</span>
            <div className="flex rounded-full bg-primary p-1">
              {product.sizes.map((size) => (
                <button
                  key={size}
                  type="button"
                  onClick={() => addSize(size)}
                  aria-label={`Add size ${size}`}
                  className="h-10 min-w-11 rounded-full px-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary-foreground hover:text-primary cursor-pointer"
                >
                  {size}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

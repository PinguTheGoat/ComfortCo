import { useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown, ArrowRight, RotateCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { GarmentShirtCanvas } from "@/components/three/GarmentShirtCanvas";
import { GARMENT_CHAPTERS } from "@/components/three/textileChapters";

if (typeof window !== "undefined") {
  gsap.registerPlugin(useGSAP, ScrollTrigger);
}

export function GarmentShowcaseStage() {
  const stageRef = useRef<HTMLDivElement>(null);
  const anatomyRef = useRef<HTMLDivElement>(null);
  const scrollProgressRef = useRef(0);
  const [activeIndex, setActiveIndex] = useState(0);
  const [manualColorIndex, setManualColorIndex] = useState<number | null>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(min-width: 768px)", () => {
        ScrollTrigger.create({
          trigger: stageRef.current,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.4,
          onUpdate: (self) => {
            scrollProgressRef.current = self.progress;
            const nextIndex = Math.min(
              GARMENT_CHAPTERS.length - 1,
              Math.round(self.progress * (GARMENT_CHAPTERS.length - 1)),
            );
            setActiveIndex((prev) => (prev === nextIndex ? prev : nextIndex));
          },
        });
        ScrollTrigger.refresh();
      });

      return () => mm.revert();
    },
    { scope: stageRef },
  );

  const displayedChapter = GARMENT_CHAPTERS[manualColorIndex ?? activeIndex] ?? GARMENT_CHAPTERS[0];

  const handleSwatchClick = (idx: number) => {
    setManualColorIndex(idx);
    setActiveIndex(idx);
  };

  const scrollToAnatomy = () => {
    anatomyRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section
      ref={stageRef}
      aria-label="Interactive 3D organic cotton garment showcase"
      className="relative w-full border-b border-border bg-background"
    >
      {/* =================================================================== */}
      {/* DESKTOP & TABLET (md+): Sticky Full-Bleed 3D Stage + Scroll Beats   */}
      {/* =================================================================== */}
      <div className="hidden md:block relative">
        {/* Sticky Full-Viewport 3D Canvas Layer */}
        <div className="sticky top-0 h-[100dvh] w-full overflow-hidden">
          {/* Subtle Architectural Studio Radial Light */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse 68% 62% at 54% 48%, oklch(0.99 0.004 85) 0%, oklch(0.962 0.008 85) 55%, oklch(0.935 0.010 85) 100%)",
            }}
          />

          {/* Monumental Background Watermark Typography */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden select-none"
          >
            <span className="font-serif text-[16vw] leading-none tracking-[-0.04em] text-foreground/[0.035] whitespace-nowrap">
              ComfortCo.
            </span>
          </div>

          {/* Interactive 3D Sculpted Boxy Shirt */}
          <div className="relative z-10 size-full">
            <GarmentShirtCanvas
              scrollProgressRef={scrollProgressRef}
              manualColorIndex={manualColorIndex}
            />
          </div>

          {/* Bottom-Right Interactive Colorway & Drag Dock */}
          <div className="absolute bottom-8 right-6 z-30 flex items-center gap-4 rounded-full border border-border/90 bg-background/90 px-4 py-2 backdrop-blur-md shadow-sm md:right-12">
            <div className="flex items-center gap-2" role="group" aria-label="Garment colourways">
              {GARMENT_CHAPTERS.map((ch, idx) => {
                const isSelected = (manualColorIndex ?? activeIndex) === idx;
                return (
                  <button
                    key={ch.id}
                    type="button"
                    onClick={() => handleSwatchClick(idx)}
                    aria-label={`Preview ${ch.colorName} (${ch.weight})`}
                    aria-pressed={isSelected}
                    title={`${ch.colorName} · ${ch.weight}`}
                    className={`size-5 rounded-full border transition-transform duration-150 cursor-pointer ${
                      isSelected
                        ? "scale-115 border-foreground ring-2 ring-primary ring-offset-2 ring-offset-background"
                        : "border-border-strong hover:scale-105"
                    }`}
                    style={{ backgroundColor: ch.colorHex }}
                  />
                );
              })}
            </div>

            <span className="h-4 w-px bg-border" aria-hidden="true" />

            <div className="flex items-center gap-2 font-mono text-[11px] tracking-[0.12em] uppercase text-foreground tabular-nums">
              <span>{displayedChapter.colorName}</span>
              <span className="text-muted-foreground">·</span>
              <span className="text-muted-foreground">{displayedChapter.weight}</span>
            </div>

            <span className="hidden lg:inline-flex items-center gap-1.5 border-s border-border ps-3 font-mono text-[10px] tracking-[0.14em] uppercase text-muted-foreground">
              <RotateCw className="size-3" aria-hidden="true" />
              Drag to spin
            </span>
          </div>
        </div>

        {/* Scroll Choreography Overlay Beats */}
        <div className="relative z-20 -mt-[100dvh] pointer-events-none">
          {/* Act 1: Opening Monumental Hero */}
          <div className="mx-auto flex h-[100dvh] max-w-[1440px] flex-col justify-between px-6 pt-28 pb-10 md:px-12">
            <div className="flex items-start justify-between">
              <div>
                <p className="font-mono text-xs tracking-[0.2em] uppercase text-muted-foreground">
                  Permanent Collection · Batch 07
                </p>
                <p className="mt-1.5 font-mono text-[11px] tracking-[0.16em] uppercase text-muted-foreground/80">
                  59°19&apos;N Stockholm — 41°26&apos;N Guimarães
                </p>
              </div>
              <p className="hidden lg:block font-mono text-[11px] tracking-[0.16em] uppercase text-muted-foreground tabular-nums">
                180 — 420 GSM Organic Cotton
              </p>
            </div>

            <div className="pointer-events-auto max-w-xl pb-4">
              <h1 className="font-serif text-5xl leading-[1.0] tracking-[-0.025em] text-foreground lg:text-[4.6rem] text-balance">
                Sculpted by weight.
                <br />
                <span className="italic font-normal">Built to outlast.</span>
              </h1>
              <p className="mt-5 max-w-[42ch] text-base leading-relaxed text-muted-foreground text-pretty">
                Eight permanent organic cotton silhouettes knitted in northern Portugal. Drag the
                garment or scroll to inspect the cut, collar rib, and dye batch.
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <Button asChild variant="primary" size="lg">
                  <Link to="/collection">
                    Explore Collection
                    <ArrowRight data-icon="inline-end" aria-hidden="true" />
                  </Link>
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="lg"
                  onClick={scrollToAnatomy}
                  className="bg-background/75 backdrop-blur-sm"
                >
                  Inspect Garment
                  <ArrowDown data-icon="inline-end" aria-hidden="true" />
                </Button>
              </div>
            </div>
          </div>

          {/* Act 2: Four Choreographed Garment Anatomy Beats */}
          <div ref={anatomyRef} className="mx-auto max-w-[1440px] px-6 pb-28 md:px-12">
            {GARMENT_CHAPTERS.map((chapter, idx) => {
              // Alternate card placement opposite the 3D shirt's shirtX offset
              const alignRight = idx % 2 === 1;
              return (
                <div
                  key={chapter.id}
                  className={`flex min-h-[82dvh] items-center ${
                    alignRight ? "justify-end" : "justify-start"
                  }`}
                >
                  <article className="pointer-events-auto w-full max-w-md rounded-xl border border-border/90 bg-background/88 p-7 backdrop-blur-md shadow-lg">
                    <div className="flex items-center justify-between gap-4">
                      <span className="font-mono text-xs tracking-[0.16em] uppercase text-primary tabular-nums">
                        0{idx + 1} / {chapter.weight}
                      </span>
                      <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.1em] text-muted-foreground">
                        <span
                          className="size-2.5 rounded-full border border-border-strong"
                          style={{ backgroundColor: chapter.colorHex }}
                          aria-hidden="true"
                        />
                        {chapter.colorName}
                      </span>
                    </div>

                    <h2 className="mt-4 font-serif text-3xl leading-[1.12] tracking-[-0.015em] text-foreground">
                      {chapter.title}
                    </h2>
                    <p className="mt-1.5 font-serif italic text-base text-muted-foreground">
                      {chapter.subtitle}
                    </p>
                    <p className="mt-4 text-sm leading-relaxed text-muted-foreground text-pretty">
                      {chapter.description}
                    </p>

                    <div className="mt-6 border-t border-border pt-4">
                      <Link
                        to="/product/$slug"
                        params={{ slug: chapter.productSlug }}
                        className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.14em] uppercase text-foreground transition-colors hover:text-primary"
                      >
                        {chapter.productLabel}
                        <ArrowRight className="size-3.5" aria-hidden="true" />
                      </Link>
                    </div>
                  </article>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* =================================================================== */}
      {/* MOBILE (< md): Full-Bleed Touch-Spin 3D Shirt + Stacked Spec Cards  */}
      {/* =================================================================== */}
      <div className="md:hidden pt-20 pb-16">
        <div className="relative h-[54dvh] min-h-[360px] w-full overflow-hidden bg-surface/65">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 flex items-center justify-center select-none"
          >
            <span className="font-serif text-[18vw] leading-none tracking-[-0.04em] text-foreground/[0.04] whitespace-nowrap">
              ComfortCo.
            </span>
          </div>
          <GarmentShirtCanvas
            scrollProgressRef={scrollProgressRef}
            manualColorIndex={manualColorIndex}
          />
          <div className="pointer-events-none absolute bottom-3 left-4 flex items-center gap-1.5 rounded-full border border-border/80 bg-background/85 px-3 py-1 font-mono text-[10px] tracking-[0.12em] uppercase text-muted-foreground backdrop-blur-sm">
            <RotateCw className="size-3" aria-hidden="true" />
            Drag to rotate
          </div>
        </div>

        {/* Mobile Colorway Selector */}
        <div className="px-6 pt-5">
          <div className="flex items-center justify-between gap-2 rounded-lg border border-border bg-surface-elevated p-2">
            {GARMENT_CHAPTERS.map((ch, idx) => {
              const isSelected = (manualColorIndex ?? activeIndex) === idx;
              return (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => handleSwatchClick(idx)}
                  aria-pressed={isSelected}
                  className={`flex flex-1 items-center justify-center gap-1.5 rounded-md py-2 font-mono text-[10px] tracking-[0.08em] uppercase transition-colors cursor-pointer ${
                    isSelected
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <span
                    className="size-2.5 rounded-full border border-black/15"
                    style={{ backgroundColor: ch.colorHex }}
                    aria-hidden="true"
                  />
                  <span>{ch.colorName.split(" ").pop()}</span>
                </button>
              );
            })}
          </div>

          <p className="mt-6 font-mono text-xs tracking-[0.18em] uppercase text-muted-foreground">
            Permanent Collection · Batch 07
          </p>
          <h1 className="mt-3 font-serif text-4xl leading-[1.04] tracking-[-0.02em] text-foreground">
            Sculpted by weight. <span className="italic font-normal">Built to outlast.</span>
          </h1>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">
            Eight permanent organic cotton silhouettes knitted in Guimarães, Portugal.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <Button asChild variant="primary" size="lg" className="w-full sm:w-auto">
              <Link to="/collection">
                Explore Collection
                <ArrowRight data-icon="inline-end" aria-hidden="true" />
              </Link>
            </Button>
          </div>

          <div className="mt-10 space-y-4">
            {GARMENT_CHAPTERS.map((ch, idx) => (
              <article
                key={ch.id}
                className="rounded-lg border border-border bg-surface-elevated p-5"
              >
                <div className="flex items-center justify-between font-mono text-xs uppercase text-muted-foreground">
                  <span className="text-primary">
                    0{idx + 1} / {ch.weight}
                  </span>
                  <span>{ch.colorName}</span>
                </div>
                <h2 className="mt-2 font-serif text-xl text-foreground">{ch.title}</h2>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                  {ch.description}
                </p>
                <Link
                  to="/product/$slug"
                  params={{ slug: ch.productSlug }}
                  className="mt-3 inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.12em] text-foreground hover:text-primary"
                >
                  {ch.productLabel}
                  <ArrowRight className="size-3.5" aria-hidden="true" />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

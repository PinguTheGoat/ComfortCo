import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { Reveal } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/button";
import editorialAtelier from "@/assets/editorial-atelier.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "Atelier & Provenance — ComfortCo." },
      {
        name: "description",
        content:
          "Designed in Stockholm and knitted in Guimarães, Portugal. Explore ComfortCo's four-stage organic cotton traceability ledger.",
      },
      { property: "og:title", content: "Atelier & Provenance — ComfortCo." },
    ],
  }),
  component: AboutPage,
});

const TRACEABILITY_LEDGER = [
  {
    step: "01 / Soil",
    title: "Rain-Fed Aegean Organic Cotton",
    location: "Western Turkey · GOTS Certified",
    body: "Conventional cotton consumes thousands of litres of synthetic irrigation. Our partner farming collective rotates winter legumes to hold seasonal rainfall naturally — zero synthetic pesticides, zero chemical defoliants.",
  },
  {
    step: "02 / Spinning & Knitting",
    title: "Combed Long-Staple Ring-Spun Yarn",
    location: "Barcelos & Guimarães, Portugal",
    body: "Long-staple fibres are combed and ring-spun into 180 GSM single jersey, 320 GSM loopback terry, 380 GSM brushed fleece, and 7-gauge four-ply fisherman ribs that resist pilling and torque.",
  },
  {
    step: "03 / Chemistry",
    title: "Closed-Loop Low-Impact Dyeing",
    location: "Guimarães Dyehouse · Oeko-Tex 100",
    body: "Our palette of Unbleached Bone, Charcoal Slate, Warm Sand, and Deep Moss is achieved without heavy metals or optical brighteners. Partner dyehouses filter and reuse 95% of process water.",
  },
  {
    step: "04 / Cut & Sew",
    title: "Numbered Small-Batch Production",
    location: "Guimarães, Portugal · 150–300 Units",
    body: "Each pattern is enzyme pre-washed prior to cutting so shrinkage is locked out before it reaches your wardrobe. Every seamstress and cutter earns a verified living wage.",
  },
];

function AboutPage() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <SiteHeader />

      <main id="main-content" tabIndex={-1} className="flex-1 pt-28 md:pt-36">
        {/* Hero */}
        <section className="mx-auto max-w-[1440px] px-6 pb-20 md:px-12">
          <Reveal className="max-w-3xl">
            <p className="font-mono text-xs tracking-[0.18em] uppercase text-muted-foreground">
              Stockholm Design Studio · Guimarães Mills
            </p>
            <h1 className="mt-4 font-serif text-4xl leading-[1.06] tracking-[-0.02em] text-foreground sm:text-6xl md:text-7xl text-balance">
              Conscious simplicity.
              <br />
              <span className="italic font-normal">Built for daily wear.</span>
            </h1>
            <p className="mt-6 max-w-[58ch] text-base leading-relaxed text-muted-foreground sm:text-lg text-pretty">
              ComfortCo began in Stockholm with a single frustration: everyday essentials were
              either disposable fast fashion or inflated luxury marked up for seasonal hype. We
              built a permanent eight-piece wardrobe focused purely on fabric weight, cut, and
              honest European mills.
            </p>
          </Reveal>

          <Reveal delay={0.08} className="mt-14">
            <div className="aspect-[16/9] overflow-hidden rounded-xl bg-surface img-frame">
              <img
                src={editorialAtelier}
                alt="Bolts of organic cotton jersey, twill, and fleece stacked on an oak table in Guimarães"
                className="size-full object-cover"
                width={1600}
                height={900}
              />
            </div>
          </Reveal>
        </section>

        {/* Traceability Ledger */}
        <section
          aria-labelledby="traceability-heading"
          className="border-t border-border bg-surface/40 py-24 md:py-28"
        >
          <div className="mx-auto max-w-[1440px] px-6 md:px-12">
            <div className="mb-14 flex flex-col justify-between gap-4 border-b border-border pb-6 sm:flex-row sm:items-end">
              <div>
                <p className="font-mono text-xs tracking-[0.18em] uppercase text-muted-foreground">
                  Supply Chain Transparency
                </p>
                <h2
                  id="traceability-heading"
                  className="mt-2 font-serif text-3xl text-foreground sm:text-4xl"
                >
                  Four-Stage Provenance Ledger
                </h2>
              </div>
              <p className="font-mono text-xs tracking-[0.12em] uppercase text-muted-foreground">
                Batch 07 · Verified
              </p>
            </div>

            <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
              {TRACEABILITY_LEDGER.map((item, idx) => (
                <Reveal
                  key={item.step}
                  delay={idx * 0.05}
                  className="rounded-lg border border-border bg-background p-8"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-xs tracking-[0.16em] uppercase text-primary">
                      {item.step}
                    </span>
                    <span className="font-mono text-xs text-muted-foreground">{item.location}</span>
                  </div>
                  <h3 className="mt-4 font-serif text-2xl text-foreground">{item.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground text-pretty">
                    {item.body}
                  </p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Permanent Collection Manifesto */}
        <section
          id="sustainability"
          className="bg-surface-dark px-6 py-24 text-surface-dark-foreground md:px-12 md:py-32"
        >
          <div className="mx-auto max-w-3xl text-center">
            <Reveal>
              <p className="font-mono text-xs tracking-[0.18em] uppercase text-surface-dark-muted">
                The Permanent Wardrobe Principle
              </p>
              <h2 className="mt-5 font-serif text-3xl leading-[1.18] text-surface-dark-foreground sm:text-5xl text-balance">
                “The most sustainable garment is the one already in your closet. The second most
                sustainable is made to outlast ten winters.”
              </h2>
              <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-surface-dark-muted text-pretty">
                We release no seasonal drops and run no clearance sales. Instead, we restock eight
                core patterns in small batches as demand requires.
              </p>
              <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
                <Button asChild variant="primary" size="lg">
                  <Link to="/collection">
                    Explore the Collection
                    <ArrowRight data-icon="inline-end" aria-hidden="true" />
                  </Link>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  className="border-surface-dark-foreground/30 text-surface-dark-foreground hover:bg-surface-dark-elevated hover:text-surface-dark-foreground"
                >
                  <Link to="/journal">Read The Journal</Link>
                </Button>
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}

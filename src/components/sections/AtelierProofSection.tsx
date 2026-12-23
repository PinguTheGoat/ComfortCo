import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import editorialAtelier from "@/assets/editorial-atelier.jpg";
import { Reveal } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/button";

const TRACEABILITY_STATS = [
  { value: "100%", label: "GOTS-certified rain-fed Aegean cotton" },
  { value: "95%", label: "Closed-loop recycled dyehouse water" },
  { value: "200", label: "Average garments per numbered batch" },
  { value: "0", label: "Seasonal markdowns or deadstock drops" },
];

export function AtelierProofSection() {
  return (
    <section
      aria-labelledby="atelier-proof-heading"
      className="bg-surface-dark text-surface-dark-foreground py-24 md:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-12">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-7">
            <div className="aspect-[16/10] overflow-hidden rounded-lg outline-1 -outline-offset-1 outline-white/10">
              <img
                src={editorialAtelier}
                alt="Bolts of unbleached ecru, slate, and deep moss organic cotton stacked on an oak cutting table in Portugal"
                className="size-full object-cover"
                loading="lazy"
                width={1400}
                height={875}
              />
            </div>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-5">
            <p className="font-mono text-xs tracking-[0.18em] uppercase text-surface-dark-muted">
              Stockholm × Guimarães
            </p>
            <h2
              id="atelier-proof-heading"
              className="mt-4 font-serif text-4xl leading-[1.08] tracking-[-0.015em] text-surface-dark-foreground sm:text-5xl text-balance"
            >
              Small-batch European mills, traced from soil to seam.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-surface-dark-muted text-pretty">
              Every ComfortCo garment is knitted, dyed, and finished within a forty-kilometre radius
              in northern Portugal by family-owned ateliers paying verified living wages.
            </p>

            <dl className="mt-10 grid grid-cols-2 gap-6 border-t border-surface-dark-foreground/15 pt-8">
              {TRACEABILITY_STATS.map((stat) => (
                <div key={stat.label}>
                  <dt className="font-serif text-3xl text-surface-dark-foreground tabular-nums">
                    {stat.value}
                  </dt>
                  <dd className="mt-1 text-xs leading-relaxed text-surface-dark-muted">
                    {stat.label}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="mt-9">
              <Button asChild variant="primary" size="lg">
                <Link to="/about">
                  Read about our Guimarães mills
                  <ArrowRight data-icon="inline-end" />
                </Link>
              </Button>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

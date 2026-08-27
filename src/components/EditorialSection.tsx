import { Button } from "@/components/ui/button";
import { FadeInView } from "@/components/motion/FadeInView";

export function EditorialSection() {
  return (
    <>
      <section className="px-6 md:px-12 py-24 md:py-32">
        <FadeInView className="max-w-lg md:ml-[8.333%]">
          <p className="font-mono text-[10px] tracking-[0.3em] uppercase text-muted-foreground mb-6">
            Our Philosophy
          </p>
          <h2 className="font-serif text-3xl md:text-5xl text-foreground leading-[1.1] mb-6">
            Less, but
            <br />
            better.
          </h2>
          <p className="font-mono text-[11px] leading-relaxed text-muted-foreground max-w-sm mb-8">
            Every piece is designed to last. We use only certified organic cotton, dyed with
            low-impact processes, and cut in small batches to eliminate waste. No logos. No seasons.
            Just essentials.
          </p>
          <Button variant="mossPill" size="pill">
            Learn More
          </Button>
        </FadeInView>
      </section>

      <section className="bg-surface-dark text-surface-dark-foreground px-6 md:px-12 py-20 md:py-28">
        <div className="max-w-md md:ml-[58.333%] space-y-8">
          <FadeInView delay={0}>
            <p className="font-mono text-[9px] tracking-[0.3em] uppercase text-surface-dark-muted mb-1">
              01
            </p>
            <p className="font-serif text-lg text-surface-dark-foreground">Organic Cotton</p>
            <p className="font-mono text-[10px] text-surface-dark-muted mt-1">
              GOTS certified, rain-fed fields
            </p>
          </FadeInView>
          <div className="w-full h-px bg-surface-dark-foreground/15" />
          <FadeInView delay={0.1}>
            <p className="font-mono text-[9px] tracking-[0.3em] uppercase text-surface-dark-muted mb-1">
              02
            </p>
            <p className="font-serif text-lg text-surface-dark-foreground">Low-Impact Dye</p>
            <p className="font-mono text-[10px] text-surface-dark-muted mt-1">
              Plant-based, zero heavy metals
            </p>
          </FadeInView>
          <div className="w-full h-px bg-surface-dark-foreground/15" />
          <FadeInView delay={0.2}>
            <p className="font-mono text-[9px] tracking-[0.3em] uppercase text-surface-dark-muted mb-1">
              03
            </p>
            <p className="font-serif text-lg text-surface-dark-foreground">Small Batch</p>
            <p className="font-mono text-[10px] text-surface-dark-muted mt-1">
              200 units per run, zero overstock
            </p>
          </FadeInView>
        </div>
      </section>
    </>
  );
}

const PROVENANCE_ITEMS = [
  "GOTS-Certified Organic Cotton",
  "Knitted in Guimarães, Portugal",
  "95% Closed-Loop Dyehouse Water",
  "Batch 07 · 150–300 Units Per Run",
  "Zero Seasonal Markdowns",
  "Enzyme Pre-Washed Before Cutting",
];

export function AtelierTicker() {
  return (
    <div
      aria-label="Atelier standards"
      className="group relative overflow-hidden border-b border-border bg-surface-elevated py-4"
    >
      <div className="flex w-max animate-[marquee_34s_linear_infinite] group-hover:[animation-play-state:paused] motion-reduce:animate-none">
        {[0, 1].map((dup) => (
          <div key={dup} className="flex shrink-0 items-center gap-8 px-4" aria-hidden={dup === 1}>
            {PROVENANCE_ITEMS.map((item) => (
              <span
                key={`${dup}-${item}`}
                className="flex items-center gap-8 font-mono text-xs tracking-[0.16em] uppercase text-muted-foreground whitespace-nowrap"
              >
                <span>{item}</span>
                <span className="size-1 rounded-full bg-primary" aria-hidden="true" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

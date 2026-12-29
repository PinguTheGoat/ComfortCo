import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { formatPrice } from "@/constants";
import { getProductBySlug } from "@/data/products";

export const WEIGHTS = [
  {
    gsm: 180,
    slug: "essential-tee",
    feel: "Light and breathable. Wear it alone in summer or under layers.",
  },
  { gsm: 290, slug: "boxy-overshirt", feel: "Between a heavy shirt and a light jacket." },
  { gsm: 310, slug: "pleated-wide-trouser", feel: "Holds a sharp line but stays soft." },
  { gsm: 320, slug: "relaxed-fleece-pant", feel: "Midweight loopback that breathes all year." },
  { gsm: 380, slug: "moss-hoodie", feel: "Dense, and brushed inside for cold mornings." },
  {
    gsm: 420,
    slug: "ribbed-crewneck-knit",
    feel: "The heaviest we make. Warm like wool, without the itch.",
  },
].map((entry) => ({ ...entry, product: getProductBySlug(entry.slug)! }));

const LIGHTEST = WEIGHTS[0].gsm;
const HEAVIEST = WEIGHTS[WEIGHTS.length - 1].gsm;

/** Sets each number as heavy as its cloth, across the typeface's full 200–800 range. */
const typeWeight = (gsm: number) =>
  Math.round(200 + ((gsm - LIGHTEST) / (HEAVIEST - LIGHTEST)) * 600);

export type WeightEntry = (typeof WEIGHTS)[number];

export function WeightPicker({
  selected,
  onSelect,
}: {
  selected: WeightEntry;
  onSelect: (entry: WeightEntry) => void;
}) {
  return (
    <section
      id="weights"
      aria-labelledby="weights-heading"
      className="grid grid-cols-1 gap-8 px-6 py-16 md:min-h-[100dvh] md:grid-cols-2 md:gap-0 md:p-0"
    >
      <div className="sticky top-[84px] z-10 aspect-[16/9] overflow-hidden rounded-md bg-surface md:relative md:top-0 md:aspect-auto md:rounded-none">
        {WEIGHTS.map((entry) => (
          <img
            key={entry.slug}
            src={entry.product.hoverImage}
            alt={entry === selected ? `Close-up of the ${entry.product.name} fabric` : ""}
            aria-hidden={entry !== selected}
            loading="lazy"
            width={800}
            height={1000}
            className={`absolute inset-0 size-full object-cover transition-opacity duration-300 ${
              entry === selected ? "opacity-100" : "opacity-0"
            }`}
          />
        ))}
      </div>

      <div className="flex flex-col justify-center md:px-12 md:py-28 lg:px-20">
        <h2
          id="weights-heading"
          className="font-serif text-4xl leading-[1.05] tracking-[-0.02em] text-foreground md:text-5xl"
        >
          How heavy do you want it?
        </h2>
        <p className="mt-3 max-w-[48ch] text-base leading-relaxed text-muted-foreground">
          Cloth is weighed in grams per square metre. A higher number means denser, warmer fabric.
        </p>

        <ul className="mt-6 md:mt-8">
          {WEIGHTS.map((entry) => {
            const isSelected = entry === selected;
            return (
              <li key={entry.slug} className="border-t border-border last:border-b">
                <button
                  type="button"
                  onClick={() => onSelect(entry)}
                  aria-expanded={isSelected}
                  className="group flex w-full items-baseline gap-5 py-2.5 text-start cursor-pointer"
                >
                  <span
                    className={`w-[4.5rem] font-serif text-4xl leading-none tabular-nums transition-colors md:w-24 md:text-5xl ${
                      isSelected ? "text-primary" : "text-foreground group-hover:text-primary"
                    }`}
                    style={{ fontWeight: typeWeight(entry.gsm) }}
                  >
                    {entry.gsm}
                  </span>
                  <span className="flex-1 text-base text-foreground">{entry.product.name}</span>
                  <span className="text-sm text-muted-foreground tabular-nums">
                    {formatPrice(entry.product.price)}
                  </span>
                </button>
                {isSelected && (
                  <div className="flex items-center justify-between gap-5 pb-4 ps-[5.75rem] md:ps-[7.25rem]">
                    <p className="text-sm leading-relaxed text-muted-foreground">{entry.feel}</p>
                    <Button asChild variant="primary" size="sm">
                      <Link to="/product/$slug" params={{ slug: entry.slug }}>
                        View
                        <span className="sr-only"> {entry.product.name}</span>
                      </Link>
                    </Button>
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

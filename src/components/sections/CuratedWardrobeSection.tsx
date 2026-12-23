import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { products } from "@/data/products";
import { formatPrice } from "@/constants";
import { ProductCard } from "@/components/commerce/ProductCard";
import { Reveal } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/button";

export function CuratedWardrobeSection() {
  const leadPiece = products.find((p) => p.slug === "moss-hoodie") ?? products[1];
  const companions = products.filter((p) =>
    ["essential-tee", "boxy-overshirt", "relaxed-fleece-pant"].includes(p.slug),
  );

  return (
    <section
      aria-labelledby="curated-wardrobe-heading"
      className="mx-auto max-w-[1440px] px-6 py-24 md:px-12 md:py-32"
    >
      <div className="mb-14 flex flex-col items-start justify-between gap-6 border-b border-border pb-8 sm:flex-row sm:items-end">
        <div>
          <p className="font-mono text-xs tracking-[0.18em] uppercase text-muted-foreground">
            Lookbook Edit · Batch 07
          </p>
          <h2
            id="curated-wardrobe-heading"
            className="mt-3 font-serif text-4xl leading-[1.08] tracking-[-0.015em] text-foreground sm:text-5xl"
          >
            Foundational Silhouettes
          </h2>
        </div>
        <Link
          to="/collection"
          className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.14em] uppercase text-foreground underline decoration-border-strong underline-offset-4 transition-colors hover:text-primary hover:decoration-primary"
        >
          View all {products.length} garments
          <ArrowRight className="size-3.5" aria-hidden="true" />
        </Link>
      </div>

      {/* Asymmetric Magazine Lookbook Grid */}
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left: Featured Monumental Piece */}
        <Reveal className="lg:col-span-6">
          <article className="group flex h-full flex-col justify-between rounded-xl border border-border bg-surface-elevated p-5 sm:p-7">
            <div>
              <Link
                to="/product/$slug"
                params={{ slug: leadPiece.slug }}
                className="block aspect-[4/5] overflow-hidden rounded-md bg-surface img-frame"
              >
                <img
                  src={leadPiece.image}
                  alt={`${leadPiece.name} in ${leadPiece.colorName}`}
                  className="size-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  width={900}
                  height={1125}
                />
              </Link>

              <div className="mt-6 flex items-start justify-between gap-4">
                <div>
                  <p className="font-mono text-xs tracking-[0.14em] uppercase text-primary">
                    {leadPiece.sku} · {leadPiece.gsm}
                  </p>
                  <h3 className="mt-1.5 font-serif text-3xl text-foreground">
                    <Link
                      to="/product/$slug"
                      params={{ slug: leadPiece.slug }}
                      className="hover:text-primary transition-colors"
                    >
                      {leadPiece.name}
                    </Link>
                  </h3>
                </div>
                <span className="font-mono text-lg text-foreground tabular-nums">
                  {formatPrice(leadPiece.price)}
                </span>
              </div>

              <p className="mt-3 max-w-[46ch] text-sm leading-relaxed text-muted-foreground text-pretty">
                {leadPiece.description}
              </p>
            </div>

            <div className="mt-6 border-t border-border pt-5 flex items-center justify-between">
              <span className="font-mono text-xs text-muted-foreground">{leadPiece.colorName}</span>
              <Button asChild variant="primary" size="sm">
                <Link to="/product/$slug" params={{ slug: leadPiece.slug }}>
                  Inspect Piece
                  <ArrowRight data-icon="inline-end" aria-hidden="true" />
                </Link>
              </Button>
            </div>
          </article>
        </Reveal>

        {/* Right: Companion Silhouettes + Editorial Index Block */}
        <div className="lg:col-span-6 grid grid-cols-1 gap-8 sm:grid-cols-2">
          {companions.map((product, index) => (
            <Reveal key={product.sku} delay={index * 0.06}>
              <ProductCard product={product} />
            </Reveal>
          ))}

          {/* Editorial Index Card filling the 4th quadrant */}
          <Reveal delay={0.18}>
            <div className="flex h-full flex-col justify-between rounded-md border border-border bg-surface/55 p-6">
              <div>
                <p className="font-mono text-xs tracking-[0.16em] uppercase text-muted-foreground">
                  Complete Archive
                </p>
                <h3 className="mt-3 font-serif text-2xl leading-snug text-foreground">
                  Eight silhouettes, four organic dyes.
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground text-pretty">
                  Explore knitwear, tailored warm-sand trousers, and raw 12oz canvas carry in the
                  full collection.
                </p>
              </div>
              <div className="mt-6">
                <Button asChild variant="outline" className="w-full">
                  <Link to="/collection">
                    Browse Full Archive
                    <ArrowRight data-icon="inline-end" aria-hidden="true" />
                  </Link>
                </Button>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

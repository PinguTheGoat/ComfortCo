import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { products } from "@/data/products";
import { Reveal } from "@/components/motion/Reveal";
import type { ProductCategory } from "@/types";
import productOvershirt from "@/assets/product-overshirt.jpg";
import productKnit from "@/assets/product-knit.jpg";
import productTrouserSand from "@/assets/product-trouser-sand.jpg";
import productTote from "@/assets/product-tote.jpg";

const CATEGORY_CARDS: Array<{
  category: ProductCategory;
  subtitle: string;
  image: string;
}> = [
  {
    category: "Tops",
    subtitle: "Jersey tees, brushed twill overshirts & heavyweight fleece",
    image: productOvershirt,
  },
  {
    category: "Knitwear",
    subtitle: "7-gauge combed organic cotton sweaters knitted in Barcelos",
    image: productKnit,
  },
  {
    category: "Bottoms",
    subtitle: "Loopback terry & tailored organic gabardine wide trousers",
    image: productTrouserSand,
  },
  {
    category: "Accessories",
    subtitle: "Unbleached 12oz duck canvas & circular-ribbed headwear",
    image: productTote,
  },
];

export function CategoryDirectorySection() {
  return (
    <section
      aria-labelledby="category-directory-heading"
      className="border-t border-border bg-surface/45 py-24 md:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-12">
        <div className="mb-12 flex items-end justify-between">
          <div>
            <p className="font-mono text-xs tracking-[0.18em] uppercase text-muted-foreground">
              Archive Index
            </p>
            <h2
              id="category-directory-heading"
              className="mt-3 font-serif text-3xl text-foreground sm:text-4xl"
            >
              Browse by Silhouette
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {CATEGORY_CARDS.map((card, index) => {
            const count = products.filter((p) => p.category === card.category).length;
            return (
              <Reveal key={card.category} delay={index * 0.05}>
                <Link
                  to="/collection"
                  search={{ category: card.category }}
                  className="group flex flex-col rounded-lg border border-border bg-background p-4 transition-[border-color,transform] duration-200 hover:border-foreground"
                >
                  <div className="aspect-[4/3] overflow-hidden rounded-sm bg-surface img-frame">
                    <img
                      src={card.image}
                      alt={card.category}
                      className="size-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                      loading="lazy"
                      width={600}
                      height={450}
                    />
                  </div>
                  <div className="mt-4 flex items-center justify-between">
                    <h3 className="font-serif text-xl text-foreground">{card.category}</h3>
                    <span className="inline-flex items-center gap-1 font-mono text-xs text-muted-foreground tabular-nums group-hover:text-primary">
                      {String(count).padStart(2, "0")}
                      <ArrowUpRight className="size-3.5" aria-hidden="true" />
                    </span>
                  </div>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                    {card.subtitle}
                  </p>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

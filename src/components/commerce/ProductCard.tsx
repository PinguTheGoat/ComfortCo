import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Plus, X } from "lucide-react";
import { toast } from "sonner";
import { formatPrice } from "@/constants";
import { useCart } from "@/contexts/cart-context";
import type { Product } from "@/types";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addItem } = useCart();
  const [sizesOpen, setSizesOpen] = useState(false);
  const onlySize = product.sizes.length === 1 ? product.sizes[0] : null;

  const handleQuickAdd = (size: string) => {
    setSizesOpen(false);
    addItem({
      slug: product.slug,
      name: product.name,
      price: product.price,
      size,
      colorName: product.colorName,
      image: product.image,
    });
    toast.success(`Added ${product.name} (${size}) to bag`);
  };

  return (
    <article className="group relative flex flex-col">
      <div className="relative aspect-[3/4] overflow-hidden rounded-md bg-surface img-frame">
        <Link
          to="/product/$slug"
          params={{ slug: product.slug }}
          aria-label={`${product.name}, ${product.colorName}, ${formatPrice(product.price)}`}
          className="block size-full"
        >
          <img
            src={product.image}
            alt={`${product.name} in ${product.colorName}`}
            className="size-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
            loading="lazy"
            width={800}
            height={1067}
          />
          {product.hoverImage && (
            <img
              src={product.hoverImage}
              alt=""
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 size-full object-cover opacity-0 transition-opacity duration-300 ease-out [@media(hover:hover)]:group-hover:opacity-100"
              loading="lazy"
              width={800}
              height={1067}
            />
          )}
        </Link>

        {/* Phones: tap to choose a size (or add straight away when there is only one) */}
        {!sizesOpen && (
          <button
            type="button"
            onClick={() => (onlySize ? handleQuickAdd(onlySize) : setSizesOpen(true))}
            aria-label={`Add ${product.name} in ${product.colorName} to bag`}
            className="absolute right-2 bottom-2 inline-flex size-11 items-center justify-center rounded-full border border-border bg-background text-foreground cursor-pointer sm:hidden"
          >
            <Plus className="size-5" strokeWidth={1.5} aria-hidden="true" />
          </button>
        )}

        {/* Size panel: opened by tap on phones, by hover or keyboard focus on larger screens */}
        <div
          className={`absolute inset-x-2 bottom-2 transition-[opacity,transform] duration-200 ease-out sm:pointer-events-none sm:inset-x-3 sm:bottom-3 sm:block sm:translate-y-1 sm:opacity-0 sm:group-focus-within:pointer-events-auto sm:group-focus-within:translate-y-0 sm:group-focus-within:opacity-100 sm:group-hover:pointer-events-auto sm:group-hover:translate-y-0 sm:group-hover:opacity-100 ${
            sizesOpen ? "" : "hidden"
          }`}
        >
          <div className="rounded-md border border-border/80 bg-background/94 p-2 backdrop-blur-sm shadow-sm">
            <div className="mb-1 flex items-center justify-between ps-1">
              <p className="text-xs text-muted-foreground">Add to bag</p>
              <button
                type="button"
                onClick={() => setSizesOpen(false)}
                aria-label="Close sizes"
                className="inline-flex size-8 items-center justify-center text-muted-foreground cursor-pointer sm:hidden"
              >
                <X className="size-4" strokeWidth={1.5} aria-hidden="true" />
              </button>
            </div>
            <div className="flex flex-wrap gap-1">
              {product.sizes.map((size) => (
                <button
                  key={size}
                  type="button"
                  onClick={() => handleQuickAdd(size)}
                  aria-label={`Quick add ${product.name} in ${product.colorName}, size ${size}`}
                  className="h-10 min-w-[2.25rem] flex-1 sm:h-8 rounded border border-border bg-surface-elevated px-2 font-mono text-[11px] text-foreground transition-[background-color,color,border-color] duration-150 hover:border-primary hover:bg-primary hover:text-primary-foreground cursor-pointer"
                >
                  {size}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Always-visible garment metadata */}
      <div className="mt-3 flex flex-col items-start justify-between gap-1 sm:flex-row sm:gap-4">
        <div className="min-w-0 max-w-full">
          <h3 className="font-serif text-base leading-snug sm:text-lg text-foreground">
            <Link
              to="/product/$slug"
              params={{ slug: product.slug }}
              className="hover:text-primary transition-colors"
            >
              {product.name}
            </Link>
          </h3>
          <p className="mt-1 text-xs text-muted-foreground sm:text-sm">
            {product.colorName}, {product.gsm}
          </p>
        </div>
        <span className="shrink-0 font-mono text-sm text-foreground tabular-nums">
          {formatPrice(product.price)}
        </span>
      </div>
    </article>
  );
}

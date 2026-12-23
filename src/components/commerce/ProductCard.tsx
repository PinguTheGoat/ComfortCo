import { Link } from "@tanstack/react-router";
import { toast } from "sonner";
import { formatPrice } from "@/constants";
import { useCart } from "@/contexts/cart-context";
import type { Product } from "@/types";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addItem } = useCart();

  const handleQuickAdd = (e: React.MouseEvent, size: string) => {
    e.preventDefault();
    e.stopPropagation();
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

        {/* Quick-Add Size Bar (hover / keyboard focus-within) */}
        <div className="pointer-events-none absolute inset-x-3 bottom-3 opacity-0 translate-y-1 transition-[opacity,transform] duration-200 ease-out group-hover:pointer-events-auto group-hover:opacity-100 group-hover:translate-y-0 group-focus-within:pointer-events-auto group-focus-within:opacity-100 group-focus-within:translate-y-0 hidden sm:block">
          <div className="rounded-md border border-border/80 bg-background/94 p-2 backdrop-blur-sm shadow-sm">
            <p className="mb-1.5 px-1 font-mono text-[10px] tracking-[0.14em] uppercase text-muted-foreground">
              Quick add
            </p>
            <div className="flex flex-wrap gap-1">
              {product.sizes.map((size) => (
                <button
                  key={size}
                  type="button"
                  onClick={(e) => handleQuickAdd(e, size)}
                  aria-label={`Quick add ${product.name} size ${size}`}
                  className="h-8 min-w-[2.25rem] flex-1 rounded border border-border bg-surface-elevated px-2 font-mono text-[11px] text-foreground transition-[background-color,color,border-color] duration-150 hover:border-primary hover:bg-primary hover:text-primary-foreground cursor-pointer"
                >
                  {size}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Always-visible garment metadata */}
      <div className="mt-3.5 flex items-start justify-between gap-4">
        <div className="min-w-0">
          <h3 className="font-serif text-lg leading-snug text-foreground">
            <Link
              to="/product/$slug"
              params={{ slug: product.slug }}
              className="hover:text-primary transition-colors"
            >
              {product.name}
            </Link>
          </h3>
          <p className="mt-1 font-mono text-xs text-muted-foreground truncate">
            {product.colorName} · {product.gsm}
          </p>
        </div>
        <span className="shrink-0 font-mono text-sm text-foreground tabular-nums">
          {formatPrice(product.price)}
        </span>
      </div>
    </article>
  );
}

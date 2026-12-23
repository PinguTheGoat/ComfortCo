import { useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Check, ChevronRight } from "lucide-react";
import { toast } from "sonner";
import type { Product } from "@/types";
import { formatPrice, FREE_SHIPPING_THRESHOLD } from "@/constants";
import { getRelatedProducts } from "@/data/products";
import { useCart } from "@/contexts/cart-context";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { SizeGuideDialog } from "@/components/commerce/SizeGuideDialog";
import { ProductCard } from "@/components/commerce/ProductCard";

export function ProductDetailView({ product }: { product: Product }) {
  const [selectedSize, setSelectedSize] = useState<string | null>(
    product.sizes.length === 1 ? product.sizes[0] : null,
  );
  const [activeImage, setActiveImage] = useState(0);
  const [sizeError, setSizeError] = useState<string | null>(null);
  const [justAdded, setJustAdded] = useState(false);
  const firstSizeRef = useRef<HTMLButtonElement>(null);
  const { addItem } = useCart();

  const related = getRelatedProducts(product.slug, 3);

  const handleAddToBag = () => {
    if (!selectedSize) {
      setSizeError("Select a garment size before adding to your bag.");
      firstSizeRef.current?.focus();
      return;
    }

    setSizeError(null);
    addItem({
      slug: product.slug,
      name: product.name,
      price: product.price,
      size: selectedSize,
      colorName: product.colorName,
      image: product.image,
    });

    setJustAdded(true);
    toast.success(`Added ${product.name} (${selectedSize}) to your bag`);
    window.setTimeout(() => setJustAdded(false), 1800);
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <SiteHeader />

      <main id="main-content" tabIndex={-1} className="flex-1 pt-24 pb-24">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mx-auto max-w-[1440px] px-6 md:px-12 pt-4 pb-6">
          <ol className="flex flex-wrap items-center gap-2 font-mono text-xs tracking-[0.12em] uppercase text-muted-foreground">
            <li>
              <Link to="/" className="hover:text-foreground transition-colors">
                Home
              </Link>
            </li>
            <li aria-hidden="true">
              <ChevronRight className="size-3.5" />
            </li>
            <li>
              <Link to="/collection" className="hover:text-foreground transition-colors">
                Collection
              </Link>
            </li>
            <li aria-hidden="true">
              <ChevronRight className="size-3.5" />
            </li>
            <li aria-current="page" className="text-foreground">
              {product.name}
            </li>
          </ol>
        </nav>

        {/* Product Dossier */}
        <section className="mx-auto max-w-[1440px] px-6 md:px-12">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Gallery */}
            <div className="lg:col-span-7">
              <div className="lg:sticky lg:top-24 flex flex-col gap-4">
                <div className="relative aspect-[3/4] overflow-hidden rounded-lg bg-surface img-frame">
                  <img
                    src={product.images[activeImage]}
                    alt={`${product.name} in ${product.colorName} — view ${activeImage + 1} of ${product.images.length}`}
                    className="size-full object-cover"
                    width={900}
                    height={1200}
                  />
                  <span className="absolute bottom-4 right-4 rounded-full bg-background/85 px-3 py-1 font-mono text-[11px] text-foreground backdrop-blur-sm tabular-nums">
                    0{activeImage + 1} / 0{product.images.length}
                  </span>
                </div>

                {product.images.length > 1 && (
                  <div className="flex gap-3" role="group" aria-label="Product views">
                    {product.images.map((img, i) => (
                      <button
                        key={img}
                        type="button"
                        onClick={() => setActiveImage(i)}
                        aria-label={`Show image ${i + 1} of ${product.name}`}
                        aria-pressed={activeImage === i}
                        className={`relative h-24 w-20 overflow-hidden rounded-md bg-surface img-frame transition-opacity cursor-pointer ${
                          activeImage === i
                            ? "ring-2 ring-primary ring-offset-2 ring-offset-background opacity-100"
                            : "opacity-65 hover:opacity-100"
                        }`}
                      >
                        <img
                          src={img}
                          alt=""
                          className="size-full object-cover"
                          width={80}
                          height={96}
                        />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Garment Info */}
            <div className="lg:col-span-5 flex flex-col justify-start lg:pt-2">
              <div className="flex flex-wrap items-center gap-3 font-mono text-xs tracking-[0.14em] uppercase text-muted-foreground">
                <span>{product.sku}</span>
                <span aria-hidden="true">·</span>
                <span>{product.batch}</span>
              </div>

              <h1 className="mt-3 font-serif text-4xl leading-[1.08] tracking-[-0.015em] text-foreground sm:text-5xl">
                {product.name}
              </h1>

              <div className="mt-4 flex items-center justify-between border-b border-border pb-6">
                <span className="font-mono text-xl font-medium text-foreground tabular-nums">
                  {formatPrice(product.price)}
                </span>
                <div className="flex items-center gap-2.5">
                  <span
                    className="size-3.5 rounded-full border border-border-strong"
                    style={{ backgroundColor: product.colorHex }}
                    aria-hidden="true"
                  />
                  <span className="font-mono text-xs text-muted-foreground">
                    {product.colorName} · {product.gsm}
                  </span>
                </div>
              </div>

              <p className="mt-6 max-w-[52ch] text-base leading-relaxed text-muted-foreground text-pretty">
                {product.description}
              </p>

              {/* Size Selection */}
              <fieldset className="mt-8">
                <div className="mb-3 flex items-center justify-between gap-4">
                  <legend className="font-mono text-xs tracking-[0.14em] uppercase text-foreground">
                    Select Size
                  </legend>
                  <SizeGuideDialog product={product} />
                </div>

                <div className="grid grid-cols-5 gap-2">
                  {product.sizes.map((size, index) => {
                    const isSelected = selectedSize === size;
                    return (
                      <button
                        key={size}
                        ref={index === 0 ? firstSizeRef : undefined}
                        type="button"
                        onClick={() => {
                          setSelectedSize(size);
                          setSizeError(null);
                        }}
                        aria-pressed={isSelected}
                        className={`h-11 rounded-md border font-mono text-xs tracking-[0.08em] uppercase transition-[background-color,color,border-color] duration-150 cursor-pointer ${
                          product.sizes.length === 1 ? "col-span-5" : ""
                        } ${
                          isSelected
                            ? "border-primary bg-primary text-primary-foreground"
                            : "border-border-strong bg-surface-elevated text-foreground hover:border-foreground"
                        }`}
                      >
                        {size}
                      </button>
                    );
                  })}
                </div>

                {sizeError && (
                  <p role="alert" className="mt-2.5 text-sm text-destructive">
                    {sizeError}
                  </p>
                )}
              </fieldset>

              {/* Primary Add to Bag Action */}
              <div className="mt-6">
                <Button
                  type="button"
                  variant="primary"
                  size="lg"
                  onClick={handleAddToBag}
                  className="w-full"
                >
                  {justAdded ? (
                    <>
                      <Check data-icon="inline-start" aria-hidden="true" />
                      Added to Bag
                    </>
                  ) : (
                    `Add to Bag — ${formatPrice(product.price)}`
                  )}
                </Button>
                <p className="mt-3 text-xs text-muted-foreground">
                  Complimentary EU shipping over {formatPrice(FREE_SHIPPING_THRESHOLD)} · 30-day
                  returns
                </p>
              </div>

              {/* Specification Accordion */}
              <div className="mt-10 border-t border-border">
                <Accordion type="multiple" defaultValue={["fabric"]}>
                  <AccordionItem value="fabric">
                    <AccordionTrigger>Fabric &amp; Construction</AccordionTrigger>
                    <AccordionContent>
                      <p className="mb-3 font-medium text-foreground">{product.material}</p>
                      <ul className="space-y-1.5">
                        {product.details.map((detail) => (
                          <li key={detail}>— {detail}</li>
                        ))}
                      </ul>
                    </AccordionContent>
                  </AccordionItem>

                  <AccordionItem value="mill">
                    <AccordionTrigger>Mill &amp; Traceability</AccordionTrigger>
                    <AccordionContent>
                      <p>
                        Spun, dyed, and finished in {product.origin} under GOTS organic and Oeko-Tex
                        Standard 100 certifications. Produced in limited runs ({product.batch}) to
                        prevent overstock.
                      </p>
                    </AccordionContent>
                  </AccordionItem>

                  <AccordionItem value="care">
                    <AccordionTrigger>Care &amp; Longevity</AccordionTrigger>
                    <AccordionContent>
                      <ul className="space-y-1.5">
                        {product.care.map((step) => (
                          <li key={step}>— {step}</li>
                        ))}
                      </ul>
                    </AccordionContent>
                  </AccordionItem>

                  <AccordionItem value="shipping">
                    <AccordionTrigger>Shipping &amp; Returns</AccordionTrigger>
                    <AccordionContent>
                      <p>
                        Dispatched within 1–2 business days from Stockholm in plastic-free
                        FSC-certified packaging. Complimentary EU delivery on orders over{" "}
                        {formatPrice(FREE_SHIPPING_THRESHOLD)}. Unworn garments may be returned or
                        exchanged within 30 days.
                      </p>
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
              </div>
            </div>
          </div>
        </section>

        {/* Cross-Sell */}
        <section className="mx-auto mt-24 max-w-[1440px] border-t border-border px-6 pt-16 md:px-12">
          <div className="mb-10 flex items-end justify-between">
            <div>
              <p className="font-mono text-xs tracking-[0.16em] uppercase text-muted-foreground">
                Complete the uniform
              </p>
              <h2 className="mt-2 font-serif text-3xl text-foreground">Pairs well with</h2>
            </div>
            <Link
              to="/collection"
              className="font-mono text-xs tracking-[0.14em] uppercase text-muted-foreground hover:text-foreground underline underline-offset-4"
            >
              View all 8 pieces
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-3">
            {related.map((item) => (
              <ProductCard key={item.sku} product={item} />
            ))}
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}

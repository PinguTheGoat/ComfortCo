import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useMemo } from "react";
import { motion } from "motion/react";
import { Search, X } from "lucide-react";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { ProductCard } from "@/components/commerce/ProductCard";
import { Reveal } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/button";
import { PRODUCT_CATEGORIES, products, searchProducts } from "@/data/products";

interface CollectionSearchParams {
  search?: string;
  category?: string;
  sort?: "featured" | "price-asc" | "price-desc" | "name";
}

export const Route = createFileRoute("/collection")({
  validateSearch: (search: Record<string, unknown>): CollectionSearchParams => {
    const validSorts = ["featured", "price-asc", "price-desc", "name"] as const;
    const rawSort = typeof search.sort === "string" ? search.sort : "featured";
    const sort = (validSorts as readonly string[]).includes(rawSort)
      ? (rawSort as CollectionSearchParams["sort"])
      : "featured";
    return {
      search: typeof search.search === "string" ? search.search : undefined,
      category: typeof search.category === "string" ? search.category : undefined,
      sort,
    };
  },
  head: () => ({
    meta: [
      { title: "The Collection — ComfortCo." },
      {
        name: "description",
        content:
          "Browse all eight permanent GOTS-certified organic cotton silhouettes crafted in northern Portugal.",
      },
      { property: "og:title", content: "The Collection — ComfortCo." },
    ],
  }),
  component: CollectionPage,
});

function CollectionPage() {
  const searchParams = Route.useSearch();
  const navigate = useNavigate();

  const currentCategory = searchParams.category || "All";
  const currentSearch = searchParams.search || "";
  const currentSort = searchParams.sort || "featured";

  const updateSearch = (updates: Partial<CollectionSearchParams>) => {
    navigate({
      to: "/collection",
      search: {
        ...searchParams,
        ...updates,
      },
    });
  };

  const filteredProducts = useMemo(() => {
    let result = [...searchProducts(currentSearch)];

    if (currentCategory && currentCategory !== "All") {
      result = result.filter((p) => p.category.toLowerCase() === currentCategory.toLowerCase());
    }

    switch (currentSort) {
      case "price-asc":
        result.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        result.sort((a, b) => b.price - a.price);
        break;
      case "name":
        result.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case "featured":
      default:
        break;
    }

    return result;
  }, [currentCategory, currentSearch, currentSort]);

  const hasActiveFilters = currentCategory !== "All" || currentSearch.trim() !== "";

  const clearAllFilters = () => {
    navigate({
      to: "/collection",
      search: {
        category: undefined,
        search: undefined,
        sort: "featured",
      },
    });
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <SiteHeader />

      <main id="main-content" tabIndex={-1} className="flex-1 pt-24 pb-24 md:pt-36 md:pb-32">
        <div className="mx-auto max-w-[1440px] px-6 md:px-12">
          {/* Header */}
          <div className="flex flex-col justify-between gap-6 border-b border-border pb-8 md:flex-row md:items-end">
            <div>
              <h1 className="font-serif text-4xl leading-[1.05] tracking-[-0.015em] text-foreground sm:text-5xl md:text-6xl">
                All garments
              </h1>
              <p className="mt-3 max-w-[54ch] text-base leading-relaxed text-muted-foreground text-pretty">
                Eight seasonless silhouettes in {products.length} colourways, knitted and tailored
                from GOTS-certified organic cotton in northern Portugal.
              </p>
            </div>

            {hasActiveFilters && (
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={clearAllFilters}
                className="self-start md:self-end"
              >
                <X data-icon="inline-start" aria-hidden="true" />
                Reset filters
              </Button>
            )}
          </div>

          {/* Filter & Sort Controls */}
          <div className="mt-6 flex flex-col items-start justify-between gap-4 lg:mt-8 lg:flex-row lg:items-center">
            {/* Category Tabs with shared layoutId */}
            <div
              className="-mx-6 flex max-w-[100vw] items-center gap-1 overflow-x-auto px-6 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0"
              role="group"
              aria-label="Filter by garment category"
            >
              {PRODUCT_CATEGORIES.map((cat) => {
                const isActive = currentCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => updateSearch({ category: cat === "All" ? undefined : cat })}
                    aria-pressed={isActive}
                    className={`relative h-10 shrink-0 rounded-full px-4 text-sm transition-colors cursor-pointer ${
                      isActive
                        ? "text-primary-foreground"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="collection-category-indicator"
                        transition={{ type: "spring", duration: 0.35, bounce: 0 }}
                        className="absolute inset-0 rounded-full bg-primary"
                        aria-hidden="true"
                      />
                    )}
                    <span className="relative z-10">{cat}</span>
                  </button>
                );
              })}
            </div>

            {/* Search & Sort */}
            <div className="flex w-full items-center gap-3 lg:w-auto">
              <div className="relative min-w-0 flex-1 sm:w-64">
                <label htmlFor="collection-search" className="sr-only">
                  Filter collection by name, colourway, or GSM
                </label>
                <Search
                  className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                <input
                  id="collection-search"
                  type="search"
                  value={currentSearch}
                  onChange={(e) => updateSearch({ search: e.target.value || undefined })}
                  placeholder="Name, colour, GSM"
                  className="h-10 w-full rounded-md border border-input bg-surface-elevated pl-9 pr-9 text-base sm:text-sm text-foreground placeholder:text-muted-foreground"
                />
                {currentSearch && (
                  <button
                    type="button"
                    onClick={() => updateSearch({ search: undefined })}
                    aria-label="Clear search filter"
                    className="absolute right-2 top-1/2 -translate-y-1/2 inline-flex size-7 items-center justify-center rounded text-muted-foreground hover:text-foreground cursor-pointer"
                  >
                    <X className="size-3.5" aria-hidden="true" />
                  </button>
                )}
              </div>

              <div className="flex shrink-0 items-center gap-2">
                <label
                  htmlFor="collection-sort"
                  className="max-sm:sr-only text-sm text-muted-foreground"
                >
                  Sort
                </label>
                <select
                  id="collection-sort"
                  value={currentSort}
                  onChange={(e) =>
                    updateSearch({ sort: e.target.value as CollectionSearchParams["sort"] })
                  }
                  className="h-10 w-32 rounded-md border border-input bg-surface-elevated px-3 text-sm text-foreground cursor-pointer sm:w-auto"
                >
                  <option value="featured">Featured</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="name">Name: A to Z</option>
                </select>
              </div>
            </div>
          </div>

          {/* Grid or Empty State */}
          <p role="status" className="mt-6 text-sm text-muted-foreground tabular-nums">
            {filteredProducts.length} {filteredProducts.length === 1 ? "garment" : "garments"}
          </p>
          <div className="mt-4">
            {filteredProducts.length === 0 ? (
              <div className="mx-auto max-w-md rounded-xl border border-border bg-surface-elevated px-6 py-16 text-center">
                <h2 className="font-serif text-2xl text-foreground">Nothing matches</h2>
                <p className="mt-2 text-sm text-muted-foreground">
                  {currentSearch.trim()
                    ? `No results for “${currentSearch.trim()}” in ${currentCategory}.`
                    : `No garments match the ${currentCategory} filter.`}
                </p>
                <Button type="button" variant="primary" onClick={clearAllFilters} className="mt-6">
                  Clear filters
                </Button>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-x-4 gap-y-9 sm:gap-x-8 sm:gap-y-12 lg:grid-cols-4">
                {filteredProducts.map((product, index) => (
                  <Reveal key={product.sku} delay={Math.min(index, 3) * 0.05}>
                    <ProductCard product={product} />
                  </Reveal>
                ))}
              </div>
            )}
          </div>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}

import { useMemo, useState } from "react";
import { Link } from "@tanstack/react-router";
import { useMotionValueEvent, useScroll } from "motion/react";
import { ArrowRight, Menu, Search, ShoppingBag } from "lucide-react";
import { useCart } from "@/contexts/cart-context";
import { products } from "@/data/products";
import { journalArticles } from "@/data/journal";
import { formatPrice } from "@/constants";
import {
  Sheet,
  SheetCloseButton,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

export function SiteHeader() {
  const { totalItems, openCart } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 40);
  });

  const searchResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      return {
        garments: products.slice(0, 4),
        essays: journalArticles.slice(0, 2),
      };
    }
    return {
      garments: products.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.colorName.toLowerCase().includes(q) ||
          p.material.toLowerCase().includes(q) ||
          p.sku.toLowerCase().includes(q),
      ),
      essays: journalArticles.filter(
        (a) => a.title.toLowerCase().includes(q) || a.category.toLowerCase().includes(q),
      ),
    };
  }, [query]);

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-primary focus:px-4 focus:py-2.5 focus:text-sm focus:font-medium focus:text-primary-foreground"
      >
        Skip to main content
      </a>

      <header
        className={`fixed inset-x-0 top-0 z-40 transition-[background-color,border-color] duration-200 ${
          scrolled
            ? "border-b border-border bg-background/92 backdrop-blur-md"
            : "border-b border-transparent bg-background/75 backdrop-blur-sm"
        }`}
      >
        <div className="mx-auto flex h-[72px] max-w-[1440px] items-center justify-between px-6 md:px-12">
          {/* Left Desktop Navigation */}
          <nav aria-label="Primary" className="hidden md:flex items-center gap-8">
            <Link
              to="/collection"
              className="font-mono text-xs tracking-[0.14em] uppercase text-muted-foreground transition-colors hover:text-foreground"
              activeProps={{ className: "text-foreground underline underline-offset-4" }}
            >
              Collection
            </Link>
            <Link
              to="/about"
              className="font-mono text-xs tracking-[0.14em] uppercase text-muted-foreground transition-colors hover:text-foreground"
              activeProps={{ className: "text-foreground underline underline-offset-4" }}
            >
              Atelier
            </Link>
            <Link
              to="/journal"
              className="font-mono text-xs tracking-[0.14em] uppercase text-muted-foreground transition-colors hover:text-foreground"
              activeProps={{ className: "text-foreground underline underline-offset-4" }}
            >
              Journal
            </Link>
          </nav>

          {/* Mobile Menu Trigger */}
          <div className="flex items-center md:hidden">
            <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
              <SheetTrigger asChild>
                <button
                  type="button"
                  aria-label="Open navigation menu"
                  className="inline-flex size-10 items-center justify-center rounded-md text-foreground hover:bg-surface cursor-pointer"
                >
                  <Menu className="size-5" strokeWidth={1.5} aria-hidden="true" />
                </button>
              </SheetTrigger>
              <SheetContent side="left" className="justify-between">
                <div>
                  <SheetHeader>
                    <SheetTitle>ComfortCo.</SheetTitle>
                    <SheetDescription className="sr-only">
                      Site navigation and search
                    </SheetDescription>
                    <SheetCloseButton label="Close navigation menu" />
                  </SheetHeader>

                  <nav aria-label="Mobile" className="flex flex-col gap-2 px-6 py-8">
                    <Link
                      to="/collection"
                      onClick={() => setMobileOpen(false)}
                      className="py-3 font-serif text-3xl text-foreground transition-colors hover:text-primary"
                    >
                      Collection
                    </Link>
                    <Link
                      to="/about"
                      onClick={() => setMobileOpen(false)}
                      className="py-3 font-serif text-3xl text-foreground transition-colors hover:text-primary"
                    >
                      Atelier
                    </Link>
                    <Link
                      to="/journal"
                      onClick={() => setMobileOpen(false)}
                      className="py-3 font-serif text-3xl text-foreground transition-colors hover:text-primary"
                    >
                      Journal
                    </Link>
                  </nav>
                </div>

                <div className="border-t border-border px-6 py-6 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => {
                      setMobileOpen(false);
                      setSearchOpen(true);
                    }}
                    className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.14em] uppercase text-foreground cursor-pointer"
                  >
                    <Search className="size-4" strokeWidth={1.5} aria-hidden="true" />
                    Search Archive
                  </button>
                  <span className="font-mono text-[11px] tracking-[0.14em] uppercase text-muted-foreground">
                    Stockholm
                  </span>
                </div>
              </SheetContent>
            </Sheet>
          </div>

          {/* Center Wordmark */}
          <Link
            to="/"
            className="font-serif text-2xl tracking-[-0.02em] text-foreground transition-opacity hover:opacity-80"
          >
            ComfortCo.
          </Link>

          {/* Right Tools: Search & Bag */}
          <div className="flex items-center gap-2 md:gap-5">
            <Dialog open={searchOpen} onOpenChange={setSearchOpen}>
              <DialogTrigger asChild>
                <button
                  type="button"
                  aria-label="Search garments and journal"
                  className="inline-flex h-10 items-center gap-2 rounded-md px-2.5 text-muted-foreground transition-colors hover:bg-surface hover:text-foreground cursor-pointer"
                >
                  <Search className="size-4" strokeWidth={1.5} aria-hidden="true" />
                  <span className="hidden sm:inline font-mono text-xs tracking-[0.12em] uppercase">
                    Search
                  </span>
                </button>
              </DialogTrigger>
              <DialogContent className="max-w-xl">
                <DialogHeader>
                  <DialogTitle>Search Archive</DialogTitle>
                  <DialogDescription>
                    Filter permanent silhouettes by name, GSM weight, colourway, or read journal
                    dispatches.
                  </DialogDescription>
                </DialogHeader>

                <div className="mt-4">
                  <label htmlFor="header-archive-search" className="sr-only">
                    Search garments and essays
                  </label>
                  <div className="relative">
                    <Search
                      className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-muted-foreground"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                    <input
                      id="header-archive-search"
                      type="search"
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                      placeholder="e.g. 380 GSM, Deep Moss, Overshirt…"
                      className="h-11 w-full rounded-md border border-input bg-surface-elevated pl-10 pr-4 text-base sm:text-sm text-foreground placeholder:text-muted-foreground"
                    />
                  </div>
                </div>

                <div className="mt-6 space-y-6">
                  <div>
                    <p className="font-mono text-[11px] tracking-[0.16em] uppercase text-muted-foreground mb-3">
                      Garments ({searchResults.garments.length})
                    </p>
                    {searchResults.garments.length === 0 ? (
                      <p className="text-sm text-muted-foreground">
                        No garments match “{query.trim()}”.
                      </p>
                    ) : (
                      <ul className="divide-y divide-border">
                        {searchResults.garments.map((product) => (
                          <li key={product.sku}>
                            <Link
                              to="/product/$slug"
                              params={{ slug: product.slug }}
                              onClick={() => setSearchOpen(false)}
                              className="flex items-center gap-4 py-2.5 transition-colors hover:bg-surface/60 rounded-md px-2 -mx-2"
                            >
                              <img
                                src={product.image}
                                alt=""
                                className="size-12 shrink-0 rounded-sm object-cover img-frame"
                                width={48}
                                height={48}
                              />
                              <div className="min-w-0 flex-1">
                                <p className="font-serif text-base text-foreground truncate">
                                  {product.name}
                                </p>
                                <p className="font-mono text-xs text-muted-foreground truncate">
                                  {product.colorName} · {product.gsm}
                                </p>
                              </div>
                              <span className="font-mono text-xs text-foreground tabular-nums">
                                {formatPrice(product.price)}
                              </span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  {searchResults.essays.length > 0 && (
                    <div>
                      <p className="font-mono text-[11px] tracking-[0.16em] uppercase text-muted-foreground mb-2">
                        Journal Dispatches
                      </p>
                      <ul className="space-y-1">
                        {searchResults.essays.map((article) => (
                          <li key={article.slug}>
                            <Link
                              to="/journal/$slug"
                              params={{ slug: article.slug }}
                              onClick={() => setSearchOpen(false)}
                              className="flex items-center justify-between rounded-md px-2 py-2 -mx-2 text-sm text-foreground transition-colors hover:bg-surface/60"
                            >
                              <span className="font-serif text-base truncate pe-4">
                                {article.title}
                              </span>
                              <ArrowRight className="size-3.5 shrink-0 text-muted-foreground" />
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </DialogContent>
            </Dialog>

            <button
              type="button"
              onClick={openCart}
              aria-label={`Open shopping bag, ${totalItems} ${totalItems === 1 ? "item" : "items"}`}
              className="inline-flex h-10 items-center gap-2 rounded-md px-2.5 font-mono text-xs tracking-[0.12em] uppercase text-foreground transition-colors hover:bg-surface cursor-pointer tabular-nums"
            >
              <ShoppingBag className="size-4" strokeWidth={1.5} aria-hidden="true" />
              <span>Bag ({totalItems})</span>
            </button>
          </div>
        </div>
      </header>
    </>
  );
}

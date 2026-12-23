import { Link } from "@tanstack/react-router";
import { Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { useCart } from "@/contexts/cart-context";
import { FREE_SHIPPING_THRESHOLD, formatPrice } from "@/constants";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetCloseButton,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";

export function CartDrawer() {
  const {
    items,
    isOpen,
    closeCart,
    removeItem,
    restoreItem,
    updateQuantity,
    totalItems,
    totalPrice,
  } = useCart();

  const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - totalPrice);
  const progressPercent = Math.min(100, Math.round((totalPrice / FREE_SHIPPING_THRESHOLD) * 100));

  const handleRemove = (slug: string, size: string) => {
    const removed = removeItem(slug, size);
    if (!removed) return;
    toast(`Removed ${removed.name}`, {
      description: `Size ${removed.size}`,
      action: {
        label: "Undo",
        onClick: () => restoreItem(removed),
      },
    });
  };

  return (
    <Sheet open={isOpen} onOpenChange={(open) => (!open ? closeCart() : undefined)}>
      <SheetContent side="right">
        <SheetHeader>
          <div>
            <SheetTitle className="tabular-nums">Shopping Bag ({totalItems})</SheetTitle>
            <SheetDescription className="sr-only">
              Review items in your shopping bag, adjust quantities, or proceed to checkout.
            </SheetDescription>
          </div>
          <SheetCloseButton label="Close shopping bag" />
        </SheetHeader>

        {/* Complimentary EU Shipping Progress */}
        <div className="border-b border-border bg-surface/50 px-6 py-3.5">
          <p className="font-mono text-xs text-foreground tabular-nums">
            {remainingForFreeShipping === 0
              ? "Complimentary EU shipping unlocked"
              : `${formatPrice(remainingForFreeShipping)} away from complimentary EU shipping`}
          </p>
          <div
            className="mt-2 h-1 w-full overflow-hidden rounded-full bg-border"
            role="progressbar"
            aria-valuenow={progressPercent}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="Free shipping threshold progress"
          >
            <div
              className="h-full bg-primary transition-[width] duration-300 ease-out"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        {/* Bag Items */}
        <div className="flex-1 overflow-y-auto overscroll-contain px-6 py-6">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center py-12">
              <div className="mb-4 flex size-12 items-center justify-center rounded-full bg-surface text-muted-foreground">
                <ShoppingBag className="size-5" strokeWidth={1.5} aria-hidden="true" />
              </div>
              <p className="font-serif text-2xl text-foreground">Your bag is empty</p>
              <p className="mt-2 max-w-[28ch] text-sm text-muted-foreground">
                Explore our eight permanent organic cotton silhouettes crafted in Portugal.
              </p>
              <Button asChild variant="primary" className="mt-6">
                <Link to="/collection" onClick={closeCart}>
                  Explore the Collection
                </Link>
              </Button>
            </div>
          ) : (
            <ul className="divide-y divide-border">
              {items.map((item) => (
                <li key={`${item.slug}-${item.size}`} className="flex gap-4 py-5 first:pt-0">
                  <Link
                    to="/product/$slug"
                    params={{ slug: item.slug }}
                    onClick={closeCart}
                    className="h-24 w-20 shrink-0 overflow-hidden rounded-sm bg-surface img-frame"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="size-full object-cover"
                      width={80}
                      height={96}
                    />
                  </Link>

                  <div className="flex min-w-0 flex-1 flex-col justify-between">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <h3 className="font-serif text-base text-foreground truncate">
                          <Link
                            to="/product/$slug"
                            params={{ slug: item.slug }}
                            onClick={closeCart}
                            className="hover:text-primary"
                          >
                            {item.name}
                          </Link>
                        </h3>
                        <p className="mt-0.5 font-mono text-xs text-muted-foreground">
                          {item.colorName} · Size {item.size}
                        </p>
                      </div>
                      <span className="shrink-0 font-mono text-sm text-foreground tabular-nums">
                        {formatPrice(item.price * item.quantity)}
                      </span>
                    </div>

                    <div className="mt-3 flex items-center justify-between">
                      <div className="inline-flex items-center rounded-md border border-border bg-surface-elevated">
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.slug, item.size, item.quantity - 1)}
                          aria-label={`Decrease quantity of ${item.name}`}
                          className="inline-flex size-9 items-center justify-center text-foreground transition-colors hover:bg-surface cursor-pointer"
                        >
                          <Minus className="size-3.5" strokeWidth={1.5} aria-hidden="true" />
                        </button>
                        <span className="w-8 text-center font-mono text-xs text-foreground tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.slug, item.size, item.quantity + 1)}
                          aria-label={`Increase quantity of ${item.name}`}
                          className="inline-flex size-9 items-center justify-center text-foreground transition-colors hover:bg-surface cursor-pointer"
                        >
                          <Plus className="size-3.5" strokeWidth={1.5} aria-hidden="true" />
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleRemove(item.slug, item.size)}
                        aria-label={`Remove ${item.name} size ${item.size}`}
                        className="inline-flex h-9 items-center gap-1.5 rounded-md px-2 font-mono text-xs text-muted-foreground transition-colors hover:bg-surface hover:text-destructive cursor-pointer"
                      >
                        <Trash2 className="size-3.5" strokeWidth={1.5} aria-hidden="true" />
                        <span>Remove</span>
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="border-t border-border bg-background px-6 py-6">
            <div className="flex items-center justify-between mb-4">
              <span className="font-mono text-xs tracking-[0.14em] uppercase text-muted-foreground">
                Subtotal
              </span>
              <span className="font-mono text-base font-medium text-foreground tabular-nums">
                {formatPrice(totalPrice)}
              </span>
            </div>
            <Button asChild variant="primary" size="lg" className="w-full">
              <Link to="/checkout" onClick={closeCart}>
                Proceed to Checkout
              </Link>
            </Button>
            <p className="mt-3 text-center text-xs text-muted-foreground">
              Taxes included. Shipping options confirmed at checkout.
            </p>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}

import { Outlet, Link, createRootRoute, HeadContent, Scripts } from "@tanstack/react-router";
import { CartProvider } from "@/contexts/CartContext";
import { useCart } from "@/contexts/cart-context";
import { CartDrawer } from "@/components/commerce/CartDrawer";
import { ErrorBoundary } from "@/components/ErrorBoundary";
import { SmoothScrollProvider } from "@/components/motion/SmoothScrollProvider";
import { RouteFocusManager } from "@/components/layout/RouteFocusManager";
import { SitePreloader } from "@/components/layout/SitePreloader";
import { Toaster } from "@/components/ui/sonner";
import { Button } from "@/components/ui/button";
import { APP_NAME, APP_DESCRIPTION } from "@/constants";

import appCss from "../styles.css?url";
import logo from "@/assets/ComfortCo._landing.png";
import favicon from "@/assets/CC._favicon.png";

function CartStatusLiveRegion() {
  const { announcement } = useCart();
  return (
    <div role="status" aria-live="polite" aria-atomic="true" className="sr-only">
      {announcement}
    </div>
  );
}

function NotFoundComponent() {
  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="flex min-h-[100dvh] items-center justify-center bg-background px-6 py-24"
    >
      <div className="max-w-md text-center">
        <p className="font-mono text-xs tracking-[0.2em] uppercase text-muted-foreground">
          404 · Not Found
        </p>
        <h1 className="mt-4 font-serif text-5xl text-foreground">Page not found</h1>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          The garment or dispatch you requested may have moved. Return to the archive to continue
          browsing.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Button asChild variant="primary">
            <Link to="/collection">Explore the Collection</Link>
          </Button>
          <Button asChild variant="outline">
            <Link to="/">Return Home</Link>
          </Button>
        </div>
      </div>
    </main>
  );
}

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1, viewport-fit=cover" },
      { title: APP_NAME },
      { name: "description", content: APP_DESCRIPTION },
      { name: "theme-color", content: "#f6f3ed" },
      { property: "og:title", content: APP_NAME },
      { property: "og:description", content: APP_DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:image", content: logo },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: APP_NAME },
      { property: "twitter:description", content: APP_DESCRIPTION },
      { name: "twitter:image", content: logo },
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
        precedence: "default",
      },
      {
        rel: "icon",
        type: "image/png",
        href: favicon,
      },
      {
        rel: "apple-touch-icon",
        href: favicon,
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
});

function RootShell({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        <ErrorBoundary>
          <CartProvider>
            <SmoothScrollProvider>
              <RouteFocusManager />
              <SitePreloader />
              {children}
              <CartDrawer />
              <Toaster />
              <CartStatusLiveRegion />
            </SmoothScrollProvider>
          </CartProvider>
        </ErrorBoundary>
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  return <Outlet />;
}

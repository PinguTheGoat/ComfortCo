import { createFileRoute, Link } from "@tanstack/react-router";
import { getProductBySlug } from "@/data/products";
import { ProductDetailView } from "@/components/commerce/ProductDetailView";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/product/$slug")({
  component: ProductDetailRoute,
  head: ({ params }) => {
    const product = getProductBySlug(params.slug);
    const title = product ? `${product.name} — ComfortCo.` : "Garment Not Found — ComfortCo.";
    const description = product
      ? product.description
      : "GOTS-certified organic cotton garments designed in Stockholm.";
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
      ],
    };
  },
});

function ProductDetailRoute() {
  const { slug } = Route.useParams();
  const product = getProductBySlug(slug);

  if (!product) {
    return (
      <div className="min-h-screen bg-background flex flex-col">
        <SiteHeader />
        <main
          id="main-content"
          tabIndex={-1}
          className="flex flex-1 items-center justify-center px-6 py-32"
        >
          <div className="max-w-md text-center">
            <h1 className="mt-3 font-serif text-4xl text-foreground">Garment not found</h1>
            <p className="mt-3 text-base text-muted-foreground">
              We could not find that garment. It may have moved or been renamed.
            </p>
            <Button asChild variant="primary" className="mt-7">
              <Link to="/collection">Shop all garments</Link>
            </Button>
          </div>
        </main>
        <SiteFooter />
      </div>
    );
  }

  // Keyed by silhouette: switching colour keeps the chosen size, switching garment resets it.
  return <ProductDetailView key={product.styleId} product={product} />;
}

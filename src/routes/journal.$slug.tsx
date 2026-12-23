import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useMotionValueEvent, useScroll } from "motion/react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { getArticleBySlug, journalArticles } from "@/data/journal";
import { getProductBySlug } from "@/data/products";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { ProductCard } from "@/components/commerce/ProductCard";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/journal/$slug")({
  component: JournalArticleRoute,
  head: ({ params }) => {
    const article = getArticleBySlug(params.slug);
    const title = article ? `${article.title} — ComfortCo. Journal` : "Journal — ComfortCo.";
    const description = article ? article.excerpt : "Textile studies and field notes.";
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

function JournalArticleRoute() {
  const { slug } = Route.useParams();
  const article = getArticleBySlug(slug);
  const { scrollYProgress } = useScroll();
  const [progress, setProgress] = useState(0);

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    setProgress(v);
  });

  if (!article) {
    return (
      <div className="min-h-screen bg-background flex flex-col">
        <SiteHeader />
        <main
          id="main-content"
          tabIndex={-1}
          className="flex flex-1 items-center justify-center px-6 py-32"
        >
          <div className="max-w-md text-center">
            <p className="font-mono text-xs tracking-[0.18em] uppercase text-muted-foreground">
              Journal Archive
            </p>
            <h1 className="mt-3 font-serif text-4xl text-foreground">Dispatch not found</h1>
            <p className="mt-3 text-base text-muted-foreground">
              The essay you requested could not be found. Explore all dispatches in our journal.
            </p>
            <Button asChild variant="primary" className="mt-7">
              <Link to="/journal">Return to Journal</Link>
            </Button>
          </div>
        </main>
        <SiteFooter />
      </div>
    );
  }

  const currentIdx = journalArticles.findIndex((a) => a.slug === article.slug);
  const nextArticle = journalArticles[(currentIdx + 1) % journalArticles.length];
  const relatedProducts = article.relatedProductSlugs
    .map((s) => getProductBySlug(s))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <SiteHeader />

      {/* Subtle reading progress hairline */}
      <div
        aria-hidden="true"
        className="fixed inset-x-0 top-[72px] z-30 h-[2px] bg-transparent pointer-events-none"
      >
        <div
          className="h-full bg-primary origin-left transition-transform duration-75"
          style={{ transform: `scaleX(${progress})` }}
        />
      </div>

      <main id="main-content" tabIndex={-1} className="flex-1 pt-28 pb-24 md:pt-36">
        <article className="mx-auto max-w-[1440px] px-6 md:px-12">
          {/* Back link */}
          <div className="mx-auto max-w-3xl">
            <Link
              to="/journal"
              className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.12em] uppercase text-muted-foreground transition-colors hover:text-foreground"
            >
              <ArrowLeft className="size-3.5" aria-hidden="true" />
              All Dispatches
            </Link>

            <div className="mt-8 flex flex-wrap items-center gap-3 font-mono text-xs tracking-[0.14em] uppercase text-muted-foreground">
              <span>{article.category}</span>
              <span aria-hidden="true">·</span>
              <span>{article.date}</span>
              <span aria-hidden="true">·</span>
              <span>{article.readTime}</span>
            </div>

            <h1 className="mt-4 font-serif text-4xl leading-[1.08] tracking-[-0.02em] text-foreground sm:text-5xl md:text-6xl text-balance">
              {article.title}
            </h1>

            <p className="mt-5 font-serif italic text-xl leading-relaxed text-muted-foreground">
              {article.subtitle}
            </p>

            <p className="mt-6 border-t border-border pt-4 font-mono text-xs tracking-[0.1em] uppercase text-muted-foreground">
              By {article.author}
            </p>
          </div>

          {/* Cover Image */}
          <figure className="mx-auto mt-12 max-w-4xl">
            <div className="aspect-[16/10] overflow-hidden rounded-lg bg-surface img-frame">
              <img
                src={article.coverImage}
                alt={article.coverCaption}
                className="size-full object-cover"
                width={1200}
                height={750}
              />
            </div>
            <figcaption className="mt-3 font-mono text-xs text-muted-foreground">
              {article.coverCaption}
            </figcaption>
          </figure>

          {/* Essay Prose */}
          <div className="mx-auto mt-14 max-w-[65ch] space-y-10">
            <blockquote className="border-s-2 border-primary ps-6 font-serif italic text-2xl leading-snug text-foreground">
              “{article.pullQuote}”
            </blockquote>

            {article.sections.map((section, idx) => (
              <section key={idx} className="space-y-4">
                {section.heading && (
                  <h2 className="font-serif text-2xl text-foreground sm:text-3xl">
                    {section.heading}
                  </h2>
                )}
                {section.paragraphs.map((p, pIdx) => (
                  <p
                    key={pIdx}
                    className="text-[1.0625rem] leading-[1.7] text-foreground/90 text-pretty"
                  >
                    {p}
                  </p>
                ))}
              </section>
            ))}
          </div>

          {/* Related Garments */}
          {relatedProducts.length > 0 && (
            <section
              aria-labelledby="article-garments-heading"
              className="mx-auto mt-20 max-w-4xl border-t border-border pt-14"
            >
              <p className="font-mono text-xs tracking-[0.16em] uppercase text-muted-foreground">
                Mentioned in this dispatch
              </p>
              <h2
                id="article-garments-heading"
                className="mt-2 font-serif text-3xl text-foreground"
              >
                Garments from the study
              </h2>
              <div className="mt-8 grid grid-cols-1 gap-8 sm:grid-cols-2">
                {relatedProducts.map((product) => (
                  <ProductCard key={product.sku} product={product} />
                ))}
              </div>
            </section>
          )}

          {/* Next Dispatch */}
          {nextArticle && nextArticle.slug !== article.slug && (
            <div className="mx-auto mt-20 max-w-4xl border-t border-border pt-10">
              <p className="font-mono text-xs tracking-[0.16em] uppercase text-muted-foreground">
                Next Dispatch
              </p>
              <Link
                to="/journal/$slug"
                params={{ slug: nextArticle.slug }}
                className="mt-3 flex items-center justify-between gap-6 group"
              >
                <span className="font-serif text-2xl sm:text-3xl text-foreground group-hover:text-primary transition-colors">
                  {nextArticle.title}
                </span>
                <ArrowRight
                  className="size-5 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-primary"
                  aria-hidden="true"
                />
              </Link>
            </div>
          )}
        </article>
      </main>

      <SiteFooter />
    </div>
  );
}

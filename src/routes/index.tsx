import { memo, useCallback, useEffect, useRef, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import editorialAtelier from "@/assets/editorial-atelier.jpg";
import { ProductCard } from "@/components/commerce/ProductCard";
import { PageBackdrop } from "@/components/home/PageBackdrop";
import { SHIRT_SCENES } from "@/components/home/shirtScenes";
import { ShirtStage } from "@/components/home/ShirtStage";
import { WEIGHTS, WeightPicker } from "@/components/home/WeightPicker";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { journalArticles } from "@/data/journal";
import { products, silhouettes } from "@/data/products";
import { clearPageTone, setPageTone, toneForColour, type Tone } from "@/lib/tone";

export const Route = createFileRoute("/")({
  component: IndexPage,
  head: () => ({
    meta: [
      { title: "ComfortCo. — Organic Cotton Essentials" },
      {
        name: "description",
        content:
          "Eight permanent silhouettes knitted and tailored from GOTS-certified organic cotton in northern Portugal. No logos. No seasons.",
      },
      { property: "og:title", content: "ComfortCo. — Organic Cotton Essentials" },
      {
        property: "og:description",
        content:
          "GOTS-certified organic cotton garments designed in Stockholm and crafted in small batches in Guimarães, Portugal.",
      },
    ],
  }),
});

const textLink =
  "text-sm text-foreground underline decoration-border-strong underline-offset-4 hover:decoration-foreground";

type Zone = "stage" | "weights" | "rest";

function IndexPage() {
  const stageTone = useRef<Tone>(SHIRT_SCENES[0].tone);
  const [weight, setWeight] = useState(WEIGHTS[4]);
  const [stageHeld, setStageHeld] = useState(true);
  const [zone, setZone] = useState<Zone>("stage");
  const mainRef = useRef<HTMLElement>(null);

  // Whichever block crosses the middle of the screen decides the page's colour.
  useEffect(() => {
    const blocks = mainRef.current?.querySelectorAll<HTMLElement>("[data-zone]");
    if (!blocks) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setZone((entry.target as HTMLElement).dataset.zone as Zone);
          }
        }
      },
      { rootMargin: "-50% 0px -50% 0px" },
    );
    blocks.forEach((block) => observer.observe(block));
    return () => observer.disconnect();
  }, []);

  const handleSceneChange = useCallback((index: number) => {
    stageTone.current = SHIRT_SCENES[index].tone;
    setPageTone(stageTone.current);
  }, []);

  const weightTone = toneForColour(weight.product.colorName);
  useEffect(() => {
    const tones: Record<Zone, Tone> = {
      stage: stageTone.current,
      weights: weightTone,
      rest: "bone",
    };
    setPageTone(tones[zone]);
  }, [zone, weightTone]);
  useEffect(() => clearPageTone, []);

  return (
    <div className="isolate flex min-h-screen flex-col">
      <PageBackdrop />
      <SiteHeader transparent={stageHeld} />
      <main ref={mainRef} id="main-content" tabIndex={-1} className="flex-1">
        <div data-zone="stage">
          <ShirtStage onSceneChange={handleSceneChange} onHeldChange={setStageHeld} />
        </div>
        <div data-zone="weights">
          <WeightPicker selected={weight} onSelect={setWeight} />
        </div>
        <div data-zone="rest">
          <RestOfPage />
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}

/** Static, so colour changes above never re-render the product grid. */
const RestOfPage = memo(function RestOfPage() {
  return (
    <>
      <section
        aria-labelledby="garments-heading"
        className="mx-auto max-w-[1440px] px-6 py-16 md:px-12 md:py-28"
      >
        <div className="mb-6 flex items-baseline justify-between gap-6 md:mb-10">
          <h2
            id="garments-heading"
            className="font-serif text-4xl tracking-[-0.02em] text-foreground md:text-5xl"
          >
            All eight
          </h2>
          <Link to="/collection" className={textLink}>
            See all {products.length} colours
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-x-4 gap-y-9 sm:gap-x-8 sm:gap-y-12 lg:grid-cols-4">
          {silhouettes.map((product) => (
            <ProductCard key={product.sku} product={product} />
          ))}
        </div>
      </section>

      <section aria-labelledby="mills-heading" className="bg-surface">
        <div className="mx-auto grid max-w-[1440px] md:grid-cols-2">
          <img
            src={editorialAtelier}
            alt="Bolts of undyed, slate and moss cotton stacked on an oak cutting table"
            className="aspect-[4/3] size-full object-cover"
            loading="lazy"
            width={1344}
            height={756}
          />
          <div className="flex flex-col justify-center px-6 py-12 md:px-16">
            <h2
              id="mills-heading"
              className="max-w-[16ch] font-serif text-4xl leading-[1.05] tracking-[-0.02em] text-foreground md:text-5xl"
            >
              Made within 40 km in northern Portugal
            </h2>
            <p className="mt-4 max-w-[46ch] text-base leading-relaxed text-muted-foreground">
              Family-owned mills knit, dye and sew every garment in runs of 150 to 300. We
              don&apos;t do seasons or sales; we restock the same eight.
            </p>
            <p className="mt-6">
              <Link to="/about" className={textLink}>
                See how they&apos;re made
              </Link>
            </p>
          </div>
        </div>
      </section>

      <section
        aria-labelledby="journal-heading"
        className="mx-auto grid max-w-[1440px] gap-6 px-6 py-16 md:grid-cols-[1fr_2fr] md:gap-16 md:px-12 md:py-24"
      >
        <h2
          id="journal-heading"
          className="font-serif text-3xl tracking-[-0.015em] text-foreground md:text-4xl"
        >
          From the journal
        </h2>
        <ul>
          {journalArticles.slice(0, 3).map((article) => (
            <li key={article.slug} className="border-t border-border last:border-b">
              <Link
                to="/journal/$slug"
                params={{ slug: article.slug }}
                className="flex items-baseline justify-between gap-6 py-4 hover:text-primary"
              >
                <span className="font-serif text-lg leading-snug md:text-xl">{article.title}</span>
                <span className="shrink-0 text-sm text-muted-foreground">
                  {article.readTime.replace(" read", "")}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
});

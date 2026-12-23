import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { z } from "zod";
import { ArrowRight, Check } from "lucide-react";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { Reveal } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/button";
import { journalArticles } from "@/data/journal";

export const Route = createFileRoute("/journal/")({
  head: () => ({
    meta: [
      { title: "The Journal — ComfortCo." },
      {
        name: "description",
        content:
          "Essays on organic textile craft, rain-fed farming, garment density, and unhurried living from the ComfortCo atelier.",
      },
      { property: "og:title", content: "The Journal — ComfortCo." },
    ],
  }),
  component: JournalIndexPage,
});

const dispatchSchema = z
  .string()
  .trim()
  .email("Enter a valid email address, such as name@example.com");

const JOURNAL_CATEGORIES = ["All", "Craft & Materials", "Philosophy", "Origins", "Care Guide"];

function JournalIndexPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [email, setEmail] = useState("");
  const [emailError, setEmailError] = useState<string | null>(null);
  const [subscribed, setSubscribed] = useState(false);

  const visibleArticles =
    selectedCategory === "All"
      ? journalArticles
      : journalArticles.filter((a) => a.category === selectedCategory);

  const leadArticle = visibleArticles[0];
  const gridArticles = visibleArticles.slice(1);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = dispatchSchema.safeParse(email);
    if (!parsed.success) {
      setEmailError(parsed.error.issues[0]?.message ?? "Enter a valid email address");
      return;
    }
    setEmailError(null);
    setSubscribed(true);
    setEmail("");
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <SiteHeader />

      <main id="main-content" tabIndex={-1} className="flex-1 pt-28 pb-24 md:pt-36 md:pb-32">
        <div className="mx-auto max-w-[1440px] px-6 md:px-12">
          {/* Header */}
          <div className="border-b border-border pb-10">
            <p className="font-mono text-xs tracking-[0.18em] uppercase text-muted-foreground">
              Editorial &amp; Field Dispatches
            </p>
            <h1 className="mt-3 font-serif text-4xl leading-[1.05] tracking-[-0.015em] text-foreground sm:text-6xl">
              The Journal
            </h1>
            <p className="mt-4 max-w-[54ch] text-base leading-relaxed text-muted-foreground text-pretty">
              Inquiries into yarn density, closed-loop dyeing, rain-fed cotton cultivation, and
              caring for garments meant to last a decade.
            </p>

            {/* Category Filter Pills */}
            <div
              className="mt-8 flex flex-wrap gap-2"
              role="group"
              aria-label="Filter dispatches by topic"
            >
              {JOURNAL_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  aria-pressed={selectedCategory === cat}
                  className={`h-9 rounded-full px-4 font-mono text-xs tracking-[0.1em] uppercase transition-colors cursor-pointer ${
                    selectedCategory === cat
                      ? "bg-primary text-primary-foreground"
                      : "border border-border bg-surface-elevated text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Lead Article */}
          {leadArticle && (
            <Reveal className="mt-14">
              <article className="grid grid-cols-1 items-center gap-10 rounded-xl border border-border bg-surface-elevated p-6 md:p-10 lg:grid-cols-12 lg:gap-12">
                <Link
                  to="/journal/$slug"
                  params={{ slug: leadArticle.slug }}
                  className="lg:col-span-6 aspect-[4/3] overflow-hidden rounded-md bg-surface img-frame block group"
                >
                  <img
                    src={leadArticle.coverImage}
                    alt={leadArticle.coverCaption}
                    className="size-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    width={900}
                    height={675}
                  />
                </Link>

                <div className="lg:col-span-6">
                  <div className="flex flex-wrap items-center gap-3 font-mono text-xs tracking-[0.14em] uppercase text-muted-foreground">
                    <span>{leadArticle.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{leadArticle.date}</span>
                    <span aria-hidden="true">·</span>
                    <span>{leadArticle.readTime}</span>
                  </div>

                  <h2 className="mt-4 font-serif text-3xl leading-[1.12] tracking-[-0.015em] text-foreground sm:text-4xl">
                    <Link
                      to="/journal/$slug"
                      params={{ slug: leadArticle.slug }}
                      className="hover:text-primary transition-colors"
                    >
                      {leadArticle.title}
                    </Link>
                  </h2>

                  <p className="mt-4 max-w-[56ch] text-base leading-relaxed text-muted-foreground text-pretty">
                    {leadArticle.excerpt}
                  </p>

                  <div className="mt-7">
                    <Button asChild variant="primary">
                      <Link to="/journal/$slug" params={{ slug: leadArticle.slug }}>
                        Read dispatch
                        <ArrowRight data-icon="inline-end" aria-hidden="true" />
                      </Link>
                    </Button>
                  </div>
                </div>
              </article>
            </Reveal>
          )}

          {/* Secondary Article Grid */}
          {gridArticles.length > 0 && (
            <div className="mt-16 grid grid-cols-1 gap-10 md:grid-cols-3">
              {gridArticles.map((article, index) => (
                <Reveal key={article.slug} delay={index * 0.06}>
                  <article className="group flex h-full flex-col justify-between border-t border-border pt-6">
                    <div>
                      <Link
                        to="/journal/$slug"
                        params={{ slug: article.slug }}
                        className="mb-5 block aspect-[4/3] overflow-hidden rounded-md bg-surface img-frame"
                      >
                        <img
                          src={article.coverImage}
                          alt={article.coverCaption}
                          className="size-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                          loading="lazy"
                          width={700}
                          height={525}
                        />
                      </Link>

                      <div className="flex items-center gap-2.5 font-mono text-xs tracking-[0.12em] uppercase text-muted-foreground">
                        <span>{article.category}</span>
                        <span aria-hidden="true">·</span>
                        <span>{article.readTime}</span>
                      </div>

                      <h3 className="mt-2.5 font-serif text-2xl leading-snug text-foreground">
                        <Link
                          to="/journal/$slug"
                          params={{ slug: article.slug }}
                          className="hover:text-primary transition-colors"
                        >
                          {article.title}
                        </Link>
                      </h3>

                      <p className="mt-3 text-sm leading-relaxed text-muted-foreground text-pretty">
                        {article.excerpt}
                      </p>
                    </div>

                    <div className="mt-6 border-t border-border pt-4">
                      <Link
                        to="/journal/$slug"
                        params={{ slug: article.slug }}
                        className="inline-flex items-center gap-1.5 font-mono text-xs tracking-[0.12em] uppercase text-foreground hover:text-primary transition-colors"
                      >
                        Read dispatch
                        <ArrowRight className="size-3.5" aria-hidden="true" />
                      </Link>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          )}

          {/* Quarterly Dispatch Subscription */}
          <section
            aria-labelledby="journal-subscribe-heading"
            className="mt-24 rounded-xl bg-surface-dark px-6 py-14 text-center text-surface-dark-foreground md:px-14"
          >
            <p className="font-mono text-xs tracking-[0.18em] uppercase text-surface-dark-muted">
              Postal Dispatches
            </p>
            <h2
              id="journal-subscribe-heading"
              className="mt-3 font-serif text-3xl text-surface-dark-foreground sm:text-4xl"
            >
              Letters on Considered Living
            </h2>
            <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-surface-dark-muted text-pretty">
              No flash sales or automated reminders. Only mill field notes, material studies, and
              quiet restock notices four times a year.
            </p>

            {subscribed ? (
              <div
                role="status"
                className="mx-auto mt-7 flex max-w-md items-center justify-center gap-2 rounded-md border border-surface-dark-foreground/20 bg-surface-dark-elevated px-5 py-3.5 text-sm text-surface-dark-foreground"
              >
                <Check className="size-4 shrink-0" aria-hidden="true" />
                <span>Thank you. You are subscribed to our next quarterly dispatch.</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} noValidate className="mx-auto mt-7 max-w-md">
                <label htmlFor="journal-dispatch-email" className="sr-only">
                  Email address for quarterly dispatches
                </label>
                <div className="flex flex-col gap-3 sm:flex-row">
                  <input
                    id="journal-dispatch-email"
                    type="email"
                    autoComplete="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (emailError) setEmailError(null);
                    }}
                    aria-invalid={emailError ? "true" : undefined}
                    aria-describedby={emailError ? "journal-dispatch-error" : undefined}
                    placeholder="name@example.com"
                    className="h-11 flex-1 rounded-md border border-surface-dark-foreground/25 bg-surface-dark-elevated px-4 text-base sm:text-sm text-surface-dark-foreground placeholder:text-surface-dark-muted"
                  />
                  <Button type="submit" variant="primary" size="lg">
                    Subscribe
                  </Button>
                </div>
                {emailError && (
                  <p
                    id="journal-dispatch-error"
                    role="alert"
                    className="mt-2.5 text-start text-xs text-surface-dark-foreground underline decoration-destructive underline-offset-4"
                  >
                    {emailError}
                  </p>
                )}
              </form>
            )}
          </section>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}

import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { journalArticles } from "@/data/journal";
import { Reveal } from "@/components/motion/Reveal";

export function JournalPreviewSection() {
  const recent = journalArticles.slice(0, 3);

  return (
    <section
      aria-labelledby="journal-preview-heading"
      className="mx-auto max-w-[1440px] px-6 py-24 md:px-12 md:py-32"
    >
      <div className="mb-14 flex flex-col items-start justify-between gap-6 border-b border-border pb-8 sm:flex-row sm:items-end">
        <div>
          <p className="font-mono text-xs tracking-[0.18em] uppercase text-muted-foreground">
            The Journal
          </p>
          <h2
            id="journal-preview-heading"
            className="mt-3 font-serif text-4xl leading-[1.08] tracking-[-0.015em] text-foreground sm:text-5xl"
          >
            Field Notes &amp; Material Studies
          </h2>
        </div>
        <Link
          to="/journal"
          className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.14em] uppercase text-foreground underline decoration-border-strong underline-offset-4 transition-colors hover:text-primary hover:decoration-primary"
        >
          All dispatches
          <ArrowRight className="size-3.5" aria-hidden="true" />
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
        {recent.map((article, index) => (
          <Reveal key={article.slug} delay={index * 0.06}>
            <article className="group flex h-full flex-col justify-between">
              <div>
                <Link
                  to="/journal/$slug"
                  params={{ slug: article.slug }}
                  className="block aspect-[4/3] overflow-hidden rounded-md bg-surface img-frame"
                >
                  <img
                    src={article.coverImage}
                    alt={article.coverCaption}
                    className="size-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    loading="lazy"
                    width={800}
                    height={600}
                  />
                </Link>

                <div className="mt-5 flex items-center gap-2.5 font-mono text-xs tracking-[0.12em] uppercase text-muted-foreground">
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
    </section>
  );
}

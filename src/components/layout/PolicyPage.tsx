import type { ReactNode } from "react";
import { SiteFooter } from "./SiteFooter";
import { SiteHeader } from "./SiteHeader";

interface PolicyPageProps {
  title: string;
  intro: string;
  sections: { heading: string; body: ReactNode }[];
}

export function PolicyPage({ title, intro, sections }: PolicyPageProps) {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <SiteHeader />
      <main id="main-content" tabIndex={-1} className="flex-1 pt-[72px]">
        <div className="mx-auto max-w-[1440px] px-6 py-14 md:px-12 md:py-20">
          <h1 className="font-serif text-5xl leading-[1.02] tracking-[-0.03em] text-foreground md:text-6xl">
            {title}
          </h1>
          <p className="mt-5 max-w-[60ch] text-base leading-relaxed text-muted-foreground">
            {intro}
          </p>
          <div className="mt-10 max-w-3xl md:mt-14">
            {sections.map(({ heading, body }) => (
              <section
                key={heading}
                className="grid gap-2 border-t border-border py-6 md:grid-cols-[1fr_2fr] md:gap-10"
              >
                <h2 className="text-base font-medium text-foreground">{heading}</h2>
                <div className="text-base leading-relaxed text-muted-foreground">{body}</div>
              </section>
            ))}
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}

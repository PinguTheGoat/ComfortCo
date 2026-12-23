import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { z } from "zod";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";

const emailSchema = z
  .string()
  .trim()
  .email("Enter a valid email address, such as name@example.com");

export function SiteFooter() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = emailSchema.safeParse(email);
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "Enter a valid email address");
      return;
    }
    setError(null);
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer className="bg-surface-dark text-surface-dark-foreground">
      <div className="mx-auto max-w-[1440px] px-6 py-16 md:px-12 md:py-24">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Brand & Dispatch */}
          <div className="lg:col-span-5">
            <Link
              to="/"
              className="font-serif text-2xl tracking-[-0.02em] text-surface-dark-foreground transition-opacity hover:opacity-80"
            >
              ComfortCo.
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-surface-dark-muted text-pretty">
              Permanent GOTS-certified organic cotton garments. Designed in Stockholm and knitted in
              small batches in Guimarães, Portugal.
            </p>

            <div className="mt-8 max-w-sm">
              <p className="font-mono text-xs tracking-[0.16em] uppercase text-surface-dark-muted mb-3">
                Quarterly Atelier Dispatch
              </p>
              {subscribed ? (
                <div
                  role="status"
                  className="flex items-center gap-2.5 rounded-md border border-surface-dark-foreground/20 bg-surface-dark-elevated px-4 py-3 text-sm text-surface-dark-foreground"
                >
                  <Check
                    className="size-4 shrink-0 text-surface-dark-foreground"
                    aria-hidden="true"
                  />
                  <span>Subscribed. You will receive our next restock &amp; textile note.</span>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate>
                  <label htmlFor="footer-dispatch-email" className="sr-only">
                    Email address for quarterly atelier dispatch
                  </label>
                  <div className="flex flex-col gap-2.5 sm:flex-row">
                    <input
                      id="footer-dispatch-email"
                      type="email"
                      autoComplete="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (error) setError(null);
                      }}
                      aria-invalid={error ? "true" : undefined}
                      aria-describedby={error ? "footer-dispatch-error" : undefined}
                      placeholder="name@example.com"
                      className="h-11 flex-1 rounded-md border border-surface-dark-foreground/25 bg-surface-dark-elevated px-3.5 text-base sm:text-sm text-surface-dark-foreground placeholder:text-surface-dark-muted"
                    />
                    <Button type="submit" variant="primary" size="lg">
                      Subscribe
                    </Button>
                  </div>
                  {error && (
                    <p
                      id="footer-dispatch-error"
                      role="alert"
                      className="mt-2 text-xs text-surface-dark-foreground underline decoration-destructive underline-offset-4"
                    >
                      {error}
                    </p>
                  )}
                </form>
              )}
            </div>
          </div>

          {/* Navigation Columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7 lg:ps-12">
            <div>
              <p className="font-mono text-xs tracking-[0.16em] uppercase text-surface-dark-muted mb-4">
                Collection
              </p>
              <ul className="flex flex-col gap-3 text-sm">
                <li>
                  <Link
                    to="/collection"
                    className="text-surface-dark-foreground/90 transition-colors hover:text-surface-dark-foreground hover:underline underline-offset-4"
                  >
                    All Garments
                  </Link>
                </li>
                <li>
                  <Link
                    to="/collection"
                    search={{ category: "Tops" }}
                    className="text-surface-dark-foreground/90 transition-colors hover:text-surface-dark-foreground hover:underline underline-offset-4"
                  >
                    Tops &amp; Fleece
                  </Link>
                </li>
                <li>
                  <Link
                    to="/collection"
                    search={{ category: "Knitwear" }}
                    className="text-surface-dark-foreground/90 transition-colors hover:text-surface-dark-foreground hover:underline underline-offset-4"
                  >
                    Knitwear
                  </Link>
                </li>
                <li>
                  <Link
                    to="/collection"
                    search={{ category: "Bottoms" }}
                    className="text-surface-dark-foreground/90 transition-colors hover:text-surface-dark-foreground hover:underline underline-offset-4"
                  >
                    Bottoms
                  </Link>
                </li>
                <li>
                  <Link
                    to="/collection"
                    search={{ category: "Accessories" }}
                    className="text-surface-dark-foreground/90 transition-colors hover:text-surface-dark-foreground hover:underline underline-offset-4"
                  >
                    Accessories
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <p className="font-mono text-xs tracking-[0.16em] uppercase text-surface-dark-muted mb-4">
                House
              </p>
              <ul className="flex flex-col gap-3 text-sm">
                <li>
                  <Link
                    to="/about"
                    className="text-surface-dark-foreground/90 transition-colors hover:text-surface-dark-foreground hover:underline underline-offset-4"
                  >
                    Guimarães Atelier
                  </Link>
                </li>
                <li>
                  <Link
                    to="/journal"
                    className="text-surface-dark-foreground/90 transition-colors hover:text-surface-dark-foreground hover:underline underline-offset-4"
                  >
                    The Journal
                  </Link>
                </li>
                <li>
                  <Link
                    to="/journal/$slug"
                    params={{ slug: "washing-less-garment-care" }}
                    className="text-surface-dark-foreground/90 transition-colors hover:text-surface-dark-foreground hover:underline underline-offset-4"
                  >
                    Garment Care
                  </Link>
                </li>
                <li>
                  <a
                    href="mailto:care@comfortco.com"
                    className="text-surface-dark-foreground/90 transition-colors hover:text-surface-dark-foreground hover:underline underline-offset-4"
                  >
                    Customer Care
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <p className="font-mono text-xs tracking-[0.16em] uppercase text-surface-dark-muted mb-4">
                Studios
              </p>
              <div className="flex flex-col gap-4 text-sm text-surface-dark-muted">
                <div>
                  <p className="text-surface-dark-foreground">Stockholm</p>
                  <p className="mt-0.5">Södermalm Design Office</p>
                </div>
                <div>
                  <p className="text-surface-dark-foreground">Guimarães</p>
                  <p className="mt-0.5">Partner Knit &amp; Dye Mills</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-surface-dark-foreground/15 pt-8 sm:flex-row sm:items-center">
          <p className="font-mono text-xs tracking-[0.12em] uppercase text-surface-dark-muted">
            © {new Date().getFullYear()} ComfortCo. GOTS-Certified Organic Essentials.
          </p>
          <p className="font-mono text-xs tracking-[0.12em] uppercase text-surface-dark-muted">
            Batch 07 · Europe
          </p>
        </div>
      </div>
    </footer>
  );
}

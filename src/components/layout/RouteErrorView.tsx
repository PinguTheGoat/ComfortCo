import { Link, useRouter, type ErrorComponentProps } from "@tanstack/react-router";
import { AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

export function RouteErrorView({ error, reset }: ErrorComponentProps) {
  const router = useRouter();
  const errorMessage = error instanceof Error ? error.message : error ? String(error) : null;

  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="flex min-h-[100dvh] items-center justify-center bg-background px-6 py-24"
    >
      <div className="max-w-md text-center">
        <div className="mx-auto mb-6 flex size-12 items-center justify-center rounded-full border border-destructive/30 bg-destructive/10 text-destructive">
          <AlertCircle className="size-5" strokeWidth={1.5} aria-hidden="true" />
        </div>
        <h1 className="font-serif text-3xl text-foreground">Unable to load this page</h1>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
          Something interrupted the view. Try reloading the route, or return to the collection.
        </p>
        {import.meta.env.DEV && errorMessage && (
          <pre className="mt-5 max-h-40 overflow-auto rounded-md border border-border bg-surface p-3 text-start font-mono text-xs text-destructive">
            {errorMessage}
          </pre>
        )}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Button
            type="button"
            variant="primary"
            onClick={() => {
              router.invalidate();
              reset();
            }}
          >
            Try again
          </Button>
          <Button asChild variant="outline">
            <Link to="/">Return home</Link>
          </Button>
        </div>
      </div>
    </main>
  );
}

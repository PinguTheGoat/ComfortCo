import { useEffect, useState } from "react";
import { Toaster as SonnerToaster } from "sonner";

export function Toaster() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <SonnerToaster
      position="bottom-left"
      toastOptions={{
        style: {
          background: "var(--surface-dark)",
          color: "var(--surface-dark-foreground)",
          border: "1px solid oklch(0.32 0.01 100)",
          fontFamily: "var(--font-sans)",
        },
        classNames: {
          description: "!text-surface-dark-muted",
        },
      }}
    />
  );
}

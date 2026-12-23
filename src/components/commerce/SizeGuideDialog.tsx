import { useState } from "react";
import { Ruler } from "lucide-react";
import type { Product } from "@/types";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

export function SizeGuideDialog({ product }: { product: Product }) {
  const [unit, setUnit] = useState<"cm" | "in">("cm");

  const firstKey = Object.keys(product.measurements)[0];
  const sample = firstKey ? product.measurements[firstKey] : {};
  const columns = Object.keys(sample) as Array<keyof typeof sample>;

  const formatVal = (cm?: number) => {
    if (cm === undefined) return "—";
    if (unit === "cm") return `${cm}`;
    return (cm / 2.54).toFixed(1);
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        <button
          type="button"
          className="inline-flex items-center gap-1.5 font-mono text-xs tracking-[0.1em] uppercase text-muted-foreground underline underline-offset-4 transition-colors hover:text-foreground cursor-pointer"
        >
          <Ruler className="size-3.5" strokeWidth={1.5} aria-hidden="true" />
          Size &amp; Fit Guide
        </button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Garment Measurements — {product.name}</DialogTitle>
          <DialogDescription>{product.fitNote}</DialogDescription>
        </DialogHeader>

        <div className="mt-4 flex items-center justify-between">
          <p className="font-mono text-xs uppercase tracking-[0.12em] text-muted-foreground">
            Measured flat on table
          </p>
          <div className="inline-flex rounded-md border border-border bg-surface p-0.5">
            {(["cm", "in"] as const).map((u) => (
              <button
                key={u}
                type="button"
                onClick={() => setUnit(u)}
                className={`rounded px-3 py-1 font-mono text-xs uppercase transition-colors cursor-pointer ${
                  unit === u
                    ? "bg-background text-foreground shadow-xs"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {u}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-4 overflow-x-auto rounded-md border border-border">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-border bg-surface/70 font-mono text-xs uppercase tracking-[0.1em] text-muted-foreground">
                <th className="px-4 py-3 font-medium">Size</th>
                {columns.map((col) => (
                  <th key={col} className="px-4 py-3 font-medium">
                    {col} ({unit})
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-border font-mono text-xs tabular-nums">
              {Object.entries(product.measurements).map(([size, vals]) => (
                <tr key={size} className="bg-background">
                  <td className="px-4 py-3 font-medium text-foreground">{size}</td>
                  {columns.map((col) => (
                    <td key={col} className="px-4 py-3 text-muted-foreground">
                      {formatVal(vals[col])}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </DialogContent>
    </Dialog>
  );
}

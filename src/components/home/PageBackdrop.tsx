import type { Tone } from "@/lib/tone";

const TONES: Tone[] = ["bone", "moss", "slate", "sand"];

/** One full-screen layer per page tone; styles.css shows the layer matching the page. */
export function PageBackdrop() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10">
      {TONES.map((tone) => (
        <div key={tone} data-tone={tone} className="tone-backdrop absolute inset-0 bg-background" />
      ))}
    </div>
  );
}

import { useEffect } from "react";

/** The page palettes in styles.css, each built around one colour of cloth. */
export type Tone = "bone" | "moss" | "slate" | "sand";

const TONE_BY_COLOUR: Record<string, Tone> = {
  "Deep Moss": "moss",
  "Charcoal Slate": "slate",
  "Warm Sand": "sand",
};

export function toneForColour(colorName: string): Tone {
  return TONE_BY_COLOUR[colorName] ?? "bone";
}

/** Recolours the whole page, header and drawers included. */
export function setPageTone(tone: Tone) {
  document.documentElement.dataset.tone = tone;
}

export function clearPageTone() {
  delete document.documentElement.dataset.tone;
}

/** Holds a page tone while the caller is mounted. */
export function usePageTone(tone: Tone) {
  useEffect(() => setPageTone(tone), [tone]);
  useEffect(() => clearPageTone, []);
}

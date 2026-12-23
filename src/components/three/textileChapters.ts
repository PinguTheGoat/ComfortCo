export interface GarmentChapter {
  id: string;
  weight: string;
  colorName: string;
  colorHex: string;
  sheenHex: string;
  normalScale: number;
  title: string;
  subtitle: string;
  description: string;
  productSlug: string;
  productLabel: string;
  /** Target shirt horizontal offset in world units (opposite the editorial card). */
  shirtX: number;
  /** Target shirt base Y rotation in radians. */
  rotY: number;
  /** Target shirt base X tilt in radians. */
  rotX: number;
  /** Camera position [x, y, z]. */
  camPos: [number, number, number];
  /** Camera lookAt target [x, y, z]. */
  camTarget: [number, number, number];
}

export const GARMENT_CHAPTERS: GarmentChapter[] = [
  {
    id: "boxy-silhouette",
    weight: "180 GSM",
    colorName: "Unbleached Bone",
    colorHex: "#ECE5D7",
    sheenHex: "#FFFDF8",
    normalScale: 1.15,
    title: "The Boxy Silhouette",
    subtitle: "Dropped shoulders, enzyme pre-washed",
    description:
      "Knitted from long-staple rain-fed Aegean organic cotton. Cut wide through the chest with a clean straight hem so it hangs off the shoulders without clinging.",
    productSlug: "essential-tee",
    productLabel: "The Essential Tee",
    shirtX: 0.48,
    rotY: 0.22,
    rotX: 0.03,
    camPos: [0, 0.08, 4.4],
    camTarget: [0, -0.02, 0],
  },
  {
    id: "collar-loft",
    weight: "380 GSM",
    colorName: "Deep Moss",
    colorHex: "#46543A",
    sheenHex: "#95A882",
    normalScale: 1.45,
    title: "Double-Needle Collar & Loft",
    subtitle: "High-density 1×1 ribbed neckline",
    description:
      "A 24mm double-needle ribbed collar engineered to lie flat and resist distortion after years of cold washing. Dyed in Guimarães using Oeko-Tex pigments.",
    productSlug: "moss-hoodie",
    productLabel: "Moss Heavyweight Hoodie",
    shirtX: -0.52,
    rotY: -0.45,
    rotX: 0.12,
    camPos: [-0.24, 0.48, 2.85],
    camTarget: [-0.45, 0.36, 0],
  },
  {
    id: "rear-drape",
    weight: "320 GSM",
    colorName: "Charcoal Slate",
    colorHex: "#4F5558",
    sheenHex: "#A4AEB2",
    normalScale: 1.35,
    title: "Three-End Rear Drape",
    subtitle: "Structured shoulder yoke & sleeve pitch",
    description:
      "Angled dropped sleeves and reinforced shoulder seams hold clean architectural volume from back to front, keeping breathable comfort indoors and under outer layers.",
    productSlug: "relaxed-fleece-pant",
    productLabel: "Relaxed Fleece Pant",
    shirtX: 0.52,
    rotY: Math.PI * 0.88,
    rotX: 0.04,
    camPos: [0.15, 0.1, 3.95],
    camTarget: [0.3, -0.02, 0],
  },
  {
    id: "permanent-palette",
    weight: "310 GSM",
    colorName: "Warm Sand",
    colorHex: "#D8C8AE",
    sheenHex: "#F7EFE2",
    normalScale: 1.25,
    title: "The Permanent Palette",
    subtitle: "Four natural tones, zero seasonal churn",
    description:
      "Every ComfortCo piece is batch-dyed across four quiet tones — Bone, Moss, Slate, and Sand — so silhouettes from every batch pair effortlessly together.",
    productSlug: "pleated-wide-trouser",
    productLabel: "Explore All 8 Pieces",
    shirtX: -0.44,
    rotY: Math.PI * 1.94,
    rotX: 0.02,
    camPos: [0, 0.06, 4.15],
    camTarget: [-0.22, -0.03, 0],
  },
];

import type { GarmentPose } from "@/components/three/garmentPose";
import { getColourways, getProductBySlug } from "@/data/products";
import { toneForColour, type Tone } from "@/lib/tone";
import type { Product } from "@/types";

export interface ShirtScene {
  word: string;
  /** Width of the word's wider half in ems, so both halves fit beside the shirt. */
  halfEm: number;
  line: string;
  tone: Tone;
  product: Product;
  pose: GarmentPose;
}

const tees = getColourways(getProductBySlug("essential-tee")!);

function scene(
  colorName: string,
  word: string,
  halfEm: number,
  line: string,
  pose: GarmentPose,
): ShirtScene {
  const product = tees.find((p) => p.colorName === colorName);
  if (!product) throw new Error(`No tee in ${colorName}`);
  return { word, halfEm, line, tone: toneForColour(colorName), product, pose };
}

/** One scroll stop per tee colour: the shirt turns, the camera moves, the page follows. */
export const SHIRT_SCENES: ShirtScene[] = [
  scene("Unbleached Bone", "Bone", 1.25, "Light 180 GSM jersey, cut wide so it hangs.", {
    colorHex: "#ECE5D7",
    sheenHex: "#FFFDF8",
    normalScale: 1.15,
    shirtX: 0,
    rotY: 0.24,
    rotX: 0.03,
    camPos: [0, 0.05, 4.3],
    camTarget: [0, -0.12, 0],
  }),
  scene("Deep Moss", "Moss", 1.45, "A double-stitched collar that stays flat.", {
    colorHex: "#4A5130",
    sheenHex: "#2E3722",
    normalScale: 1.45,
    shirtX: 0,
    rotY: -0.5,
    rotX: 0.14,
    camPos: [0, 0.5, 3.7],
    camTarget: [0, 0.12, 0],
  }),
  scene("Charcoal Slate", "Slate", 1.3, "Dropped shoulders. Clean from behind.", {
    colorHex: "#4F5558",
    sheenHex: "#33393C",
    normalScale: 1.35,
    shirtX: 0,
    rotY: Math.PI * 0.9,
    rotX: 0.04,
    camPos: [0, 0.25, 4],
    camTarget: [0, 0.1, 0],
  }),
  scene("Warm Sand", "Sand", 1.25, "Four colours. No logos. No seasons.", {
    colorHex: "#A8895A",
    sheenHex: "#5E4C32",
    normalScale: 1.25,
    shirtX: 0,
    rotY: Math.PI * 1.86,
    rotX: 0.05,
    camPos: [0, 0.3, 4],
    camTarget: [0, 0, 0],
  }),
];

export const SHIRT_POSES = SHIRT_SCENES.map((s) => s.pose);

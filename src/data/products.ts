import productTee from "@/assets/product-tee.jpg";
import productTeeDetail from "@/assets/product-tee-detail.jpg";
import productHoodie from "@/assets/product-hoodie.jpg";
import productHoodieDetail from "@/assets/product-hoodie-detail.jpg";
import productPants from "@/assets/product-pants.jpg";
import productPantsDetailSlate from "@/assets/product-pants-detail-slate.jpg";
import productTote from "@/assets/product-tote.jpg";
import productToteDetail from "@/assets/product-tote-detail.jpg";
import productOvershirt from "@/assets/product-overshirt.jpg";
import productOvershirtDetail from "@/assets/product-overshirt-detail.jpg";
import productKnit from "@/assets/product-knit.jpg";
import productKnitDetail from "@/assets/product-knit-detail.jpg";
import productTrouserSand from "@/assets/product-trouser-sand.jpg";
import productTrouserSandDetail from "@/assets/product-pants-detail.jpg";
import productBeanie from "@/assets/product-beanie.jpg";
import productTeeSlate from "@/assets/product-tee-slate.jpg";
import productTeeSlateDetail from "@/assets/product-tee-detail-slate.jpg";
import productTeeMoss from "@/assets/product-tee-moss.jpg";
import productTeeMossDetail from "@/assets/product-tee-detail-moss.jpg";
import productHoodieSlate from "@/assets/product-hoodie-slate.jpg";
import productHoodieSlateDetail from "@/assets/product-hoodie-detail-slate.jpg";
import productPantsMoss from "@/assets/product-pants-moss.jpg";
import productPantsMossDetail from "@/assets/product-pants-detail-moss.jpg";
import productOvershirtMoss from "@/assets/product-overshirt-moss.jpg";
import productOvershirtMossDetail from "@/assets/product-overshirt-detail-moss.jpg";
import productKnitMoss from "@/assets/product-knit-moss.jpg";
import productKnitMossDetail from "@/assets/product-knit-detail-moss.jpg";
import productTrouserSlate from "@/assets/product-trouser-slate.jpg";
import productTrouserSlateDetail from "@/assets/product-trouser-detail-slate.jpg";
import productBeanieDetail from "@/assets/product-beanie-detail-moss.jpg";
import productBeanieSlate from "@/assets/product-beanie-slate.jpg";
import productBeanieSlateDetail from "@/assets/product-beanie-detail-slate.jpg";
import productTeeSand from "@/assets/product-tee-sand.jpg";
import productTeeSandDetail from "@/assets/product-tee-detail-sand.jpg";
import type { Product, ProductCategory } from "@/types";

/** The eight garments, each in its original colour. */
export const silhouettes: Product[] = [
  {
    slug: "essential-tee",
    styleId: "tee",
    sku: "CC-01",
    name: "The Essential Tee",
    category: "Tops",
    price: 68,
    colorName: "Unbleached Bone",
    colorHex: "#ECE5D5",
    gsm: "180 GSM",
    material: "100% GOTS Organic Cotton Jersey",
    batch: "Batch 07 · 250 units",
    origin: "Guimarães, Portugal",
    fitNote: "Relaxed boxy cut with slightly dropped shoulders. Take your usual size.",
    image: productTee,
    hoverImage: productTeeDetail,
    images: [productTee, productTeeDetail],
    description:
      "Our foundational jersey tee, knitted from long-staple rain-fed organic cotton in northern Portugal. Cut with a clean boxy drape and a dense ribbed collar that holds its shape through years of washing.",
    details: [
      "100% GOTS-certified rain-fed organic cotton",
      "180 GSM combed single-jersey knit",
      "Double-needle bound collar ribbing",
      "Enzyme pre-washed for zero shrinkage",
      "Blind-stitched cuffs and hem",
      "Cut and sewn in Guimarães, Portugal",
    ],
    care: [
      "Machine wash cold at 30°C on a gentle cycle",
      "Wash with similar natural tones using mild detergent",
      "Reshape while damp and dry flat on a rack",
      "Do not tumble dry or bleach",
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    measurements: {
      XS: { chest: 102, length: 65, shoulder: 45 },
      S: { chest: 108, length: 67, shoulder: 47 },
      M: { chest: 114, length: 69, shoulder: 49 },
      L: { chest: 120, length: 71, shoulder: 51 },
      XL: { chest: 126, length: 73, shoulder: 53 },
    },
    featured: true,
  },
  {
    slug: "moss-hoodie",
    styleId: "hoodie",
    sku: "CC-02",
    name: "Moss Heavyweight Hoodie",
    category: "Tops",
    price: 128,
    colorName: "Deep Moss",
    colorHex: "#49563B",
    gsm: "380 GSM",
    material: "100% GOTS Organic Brushed Fleece",
    batch: "Batch 07 · 200 units",
    origin: "Guimarães, Portugal",
    fitNote: "Generous, structured silhouette with double-lined hood. True to size.",
    image: productHoodie,
    hoverImage: productHoodieDetail,
    images: [productHoodie, productHoodieDetail],
    description:
      "Knitted at 380 GSM and brushed on the interior for quiet warmth without bulk. Dyed in our signature Deep Moss using Oeko-Tex certified low-impact pigments and finished with flatlock seams throughout.",
    details: [
      "100% GOTS-certified organic cotton",
      "380 GSM heavyweight brushed-back fleece",
      "Double-layered self-fabric hood",
      "Reinforced flatlock seam construction",
      "Kangaroo pocket with concealed internal phone sleeve",
      "Cut and sewn in Guimarães, Portugal",
    ],
    care: [
      "Machine wash cold at 30°C inside out",
      "Line dry away from direct radiators",
      "Steam lightly if needed; avoid ironing ribbed cuffs",
      "Wash sparingly to preserve brushed interior loft",
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    measurements: {
      XS: { chest: 110, length: 64, shoulder: 50 },
      S: { chest: 116, length: 66, shoulder: 52 },
      M: { chest: 122, length: 68, shoulder: 54 },
      L: { chest: 128, length: 70, shoulder: 56 },
      XL: { chest: 134, length: 72, shoulder: 58 },
    },
    featured: true,
  },
  {
    slug: "relaxed-fleece-pant",
    styleId: "fleece-pant",
    sku: "CC-03",
    name: "Relaxed Fleece Pant",
    category: "Bottoms",
    price: 98,
    colorName: "Charcoal Slate",
    colorHex: "#555B5C",
    gsm: "320 GSM",
    material: "100% GOTS Organic Loopback Cotton",
    batch: "Batch 07 · 200 units",
    origin: "Guimarães, Portugal",
    fitNote: "Wide, straight leg with an elasticated drawcord waist.",
    image: productPants,
    hoverImage: productPantsDetailSlate,
    images: [productPants, productPantsDetailSlate],
    description:
      "Tailored ease for studio and travel. Cut from 320 GSM unbrushed loopback cotton so it breathes year-round while holding a clean architectural drape from hip to hem.",
    details: [
      "100% GOTS-certified organic cotton loopback",
      "320 GSM breathable mid-heavy French terry",
      "Wide straight-leg profile",
      "Encased elastic waistband with organic cotton drawcord",
      "Deep side-seam pockets and single rear patch pocket",
      "Cut and sewn in Guimarães, Portugal",
    ],
    care: [
      "Machine wash cold at 30°C inside out",
      "Dry flat to preserve leg drape",
      "Warm iron on reverse if desired",
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    measurements: {
      XS: { waist: 68, inseam: 74, length: 100 },
      S: { waist: 73, inseam: 75, length: 102 },
      M: { waist: 78, inseam: 76, length: 104 },
      L: { waist: 84, inseam: 77, length: 106 },
      XL: { waist: 90, inseam: 78, length: 108 },
    },
    featured: true,
  },
  {
    slug: "canvas-tote",
    styleId: "tote",
    sku: "CC-04",
    name: "Unbleached Canvas Tote",
    category: "Accessories",
    price: 42,
    colorName: "Raw Ecru",
    colorHex: "#DED4C2",
    gsm: "12 OZ",
    material: "100% GOTS Organic Duck Canvas",
    batch: "Batch 07 · 300 units",
    origin: "Guimarães, Portugal",
    fitNote: "Fits a 16-inch laptop, sketchbook, and daily essentials comfortably.",
    image: productTote,
    hoverImage: productToteDetail,
    images: [productTote, productToteDetail],
    description:
      "Left completely unbleached and undyed so natural cotton seed flecks remain visible in the weave. Constructed from 12oz duck canvas with box-stitched webbing handles and a structured gusseted base.",
    details: [
      "100% GOTS-certified unbleached organic canvas",
      "12oz (405 GSM) tight-weave duck cloth",
      "Double-stitched shoulder webbing straps",
      "Suspended internal pocket for keys and notebook",
      "Reinforced flat base",
      "Cut and sewn in Guimarães, Portugal",
    ],
    care: [
      "Spot clean with cold water and mild soap",
      "Do not machine wash or wring to preserve crisp canvas hand",
      "Air dry flat",
    ],
    sizes: ["One Size"],
    measurements: {
      "One Size": { width: 41, length: 44 },
    },
    featured: true,
  },
  {
    slug: "boxy-overshirt",
    styleId: "overshirt",
    sku: "CC-05",
    name: "Boxy Twill Overshirt",
    category: "Tops",
    price: 145,
    colorName: "Chalk Stone",
    colorHex: "#E7E2D8",
    gsm: "290 GSM",
    material: "100% GOTS Brushed Organic Twill",
    batch: "Batch 07 · 150 units",
    origin: "Guimarães, Portugal",
    fitNote: "Layering-ready boxy silhouette. Size down for a closer shirting fit.",
    image: productOvershirt,
    hoverImage: productOvershirtDetail,
    images: [productOvershirt, productOvershirtDetail],
    description:
      "Bridging shirting and light outerwear. Woven from 290 GSM organic cotton twill that is lightly peached on the face, finished with matte natural horn buttons and twin utility chest pockets.",
    details: [
      "100% GOTS-certified organic cotton twill",
      "290 GSM lightly peached surface",
      "Corozo and natural matte horn buttons",
      "Double-needle felled seams throughout",
      "Twin patch pockets with reinforced bar tacks",
      "Cut and sewn in Guimarães, Portugal",
    ],
    care: [
      "Machine wash cold at 30°C with buttons fastened",
      "Hang on a wide wooden hanger to dry",
      "Steam or press warm on reverse",
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    measurements: {
      XS: { chest: 108, length: 68, shoulder: 46 },
      S: { chest: 114, length: 70, shoulder: 48 },
      M: { chest: 120, length: 72, shoulder: 50 },
      L: { chest: 126, length: 74, shoulder: 52 },
      XL: { chest: 132, length: 76, shoulder: 54 },
    },
  },
  {
    slug: "ribbed-crewneck-knit",
    styleId: "crewneck-knit",
    sku: "CC-06",
    name: "Ribbed Crewneck Knit",
    category: "Knitwear",
    price: 138,
    colorName: "Charcoal Slate",
    colorHex: "#434749",
    gsm: "420 GSM",
    material: "100% Combed Organic Cotton Knit",
    batch: "Batch 07 · 150 units",
    origin: "Barcelos, Portugal",
    fitNote: "Substantial 7-gauge rib with natural give. True to size.",
    image: productKnit,
    hoverImage: productKnitDetail,
    images: [productKnit, productKnitDetail],
    description:
      "Fully fashioned on flat-bed knitting machines in Barcelos using four-ply combed organic cotton yarn. Dense 7-gauge fisherman ribbing delivers wool-like warmth with crisp cotton breathability and zero itch.",
    details: [
      "100% GOTS-certified four-ply combed organic cotton",
      "420 GSM 7-gauge fisherman rib structure",
      "Fully fashioned raglan sleeves with linked seams",
      "Double-ribbed crew collar",
      "Pre-washed for dimensional stability",
      "Knitted in Barcelos, Portugal",
    ],
    care: [
      "Hand wash cold or wool-cycle at 20°C",
      "Never hang wet; always dry flat on a towel",
      "Store folded to prevent shoulder stretching",
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    measurements: {
      XS: { chest: 104, length: 63, shoulder: 44 },
      S: { chest: 110, length: 65, shoulder: 46 },
      M: { chest: 116, length: 67, shoulder: 48 },
      L: { chest: 122, length: 69, shoulder: 50 },
      XL: { chest: 128, length: 71, shoulder: 52 },
    },
  },
  {
    slug: "pleated-wide-trouser",
    styleId: "trouser",
    sku: "CC-07",
    name: "Pleated Wide Trouser",
    category: "Bottoms",
    price: 132,
    colorName: "Warm Sand",
    colorHex: "#D8C8AE",
    gsm: "310 GSM",
    material: "100% GOTS Organic Cotton Gabardine",
    batch: "Batch 07 · 150 units",
    origin: "Guimarães, Portugal",
    fitNote: "High-to-mid rise with single front pleats and generous wide leg.",
    image: productTrouserSand,
    hoverImage: productTrouserSandDetail,
    images: [productTrouserSand, productTrouserSandDetail],
    description:
      "Crisp yet supple 310 GSM organic cotton gabardine tailored with deep single pleats, slanted side pockets, and a clean belt-looped waistband. Holds a sharp line while moving effortlessly.",
    details: [
      "100% GOTS-certified organic cotton gabardine",
      "310 GSM compact-spun high-twist twill",
      "Single front pleat and relaxed wide leg",
      "Internal French-bearer button closure",
      "Organic cotton poplin pocket bags",
      "Tailored in Guimarães, Portugal",
    ],
    care: [
      "Machine wash cold at 30°C on gentle cycle",
      "Hang from trouser clips to air dry",
      "Press warm with steam along the crease",
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    measurements: {
      XS: { waist: 72, inseam: 75, length: 103 },
      S: { waist: 76, inseam: 76, length: 105 },
      M: { waist: 81, inseam: 77, length: 107 },
      L: { waist: 86, inseam: 78, length: 109 },
      XL: { waist: 91, inseam: 78, length: 110 },
    },
  },
  {
    slug: "ribbed-moss-beanie",
    styleId: "beanie",
    sku: "CC-08",
    name: "Ribbed Cotton Beanie",
    category: "Accessories",
    price: 48,
    colorName: "Deep Moss",
    colorHex: "#49563B",
    gsm: "7-GAUGE",
    material: "100% GOTS Combed Organic Cotton",
    batch: "Batch 07 · 250 units",
    origin: "Barcelos, Portugal",
    fitNote: "One size with adaptive turn-back cuff.",
    image: productBeanie,
    hoverImage: productBeanieDetail,
    images: [productBeanie, productBeanieDetail],
    description:
      "Knitted in the same Deep Moss batch dye as our heavyweight fleece so tones align cleanly. Seamless circular-knit crown with a double-folded rib cuff for cool Nordic mornings.",
    details: [
      "100% GOTS-certified organic cotton yarn",
      "Seamless 7-gauge circular rib knit",
      "Adjustable turn-back cuff",
      "Oeko-Tex certified pigment dye",
      "Knitted in Barcelos, Portugal",
    ],
    care: ["Hand wash cold with mild soap", "Press gently in a towel and dry flat"],
    sizes: ["One Size"],
    measurements: {
      "One Size": { width: 22, length: 21 },
    },
  },
];

const DEEP_MOSS = { colorName: "Deep Moss", colorHex: "#49563B" };
const WARM_SAND = { colorName: "Warm Sand", colorHex: "#D8C8AE" };
const CHARCOAL_SLATE = { colorName: "Charcoal Slate", colorHex: "#555B5C" };

function photos(image: string, detail: string) {
  return { image, hoverImage: detail, images: [image, detail] };
}

type ColourwayFields = Pick<
  Product,
  "slug" | "sku" | "colorName" | "colorHex" | "batch" | "image" | "hoverImage" | "images"
> &
  Partial<Pick<Product, "name" | "description">>;

/** A new colour of an existing silhouette: same cut, fabric, sizing, and price. */
function colourway(baseSlug: string, fields: ColourwayFields): Product {
  const base = silhouettes.find((p) => p.slug === baseSlug);
  if (!base) throw new Error(`Unknown base product: ${baseSlug}`);
  return { ...base, featured: false, ...fields };
}

export const products: Product[] = [
  ...silhouettes,
  colourway("essential-tee", {
    slug: "essential-tee-slate",
    sku: "CC-09",
    ...CHARCOAL_SLATE,
    batch: "Batch 07 · 200 units",
    ...photos(productTeeSlate, productTeeSlateDetail),
  }),
  colourway("essential-tee", {
    slug: "essential-tee-moss",
    sku: "CC-10",
    ...DEEP_MOSS,
    batch: "Batch 07 · 200 units",
    ...photos(productTeeMoss, productTeeMossDetail),
  }),
  colourway("essential-tee", {
    slug: "essential-tee-sand",
    sku: "CC-17",
    ...WARM_SAND,
    batch: "Batch 07 · 200 units",
    ...photos(productTeeSand, productTeeSandDetail),
  }),
  colourway("moss-hoodie", {
    slug: "slate-hoodie",
    sku: "CC-11",
    ...CHARCOAL_SLATE,
    batch: "Batch 07 · 150 units",
    ...photos(productHoodieSlate, productHoodieSlateDetail),
    name: "Slate Heavyweight Hoodie",
    description:
      "Knitted at 380 GSM and brushed on the interior for quiet warmth without bulk. Dyed in Charcoal Slate using Oeko-Tex certified low-impact pigments and finished with flatlock seams throughout.",
  }),
  colourway("relaxed-fleece-pant", {
    slug: "relaxed-fleece-pant-moss",
    sku: "CC-12",
    ...DEEP_MOSS,
    batch: "Batch 07 · 150 units",
    ...photos(productPantsMoss, productPantsMossDetail),
  }),
  colourway("boxy-overshirt", {
    slug: "boxy-overshirt-moss",
    sku: "CC-13",
    ...DEEP_MOSS,
    batch: "Batch 07 · 150 units",
    ...photos(productOvershirtMoss, productOvershirtMossDetail),
  }),
  colourway("ribbed-crewneck-knit", {
    slug: "ribbed-crewneck-knit-moss",
    sku: "CC-14",
    ...DEEP_MOSS,
    batch: "Batch 07 · 150 units",
    ...photos(productKnitMoss, productKnitMossDetail),
  }),
  colourway("pleated-wide-trouser", {
    slug: "pleated-wide-trouser-slate",
    sku: "CC-15",
    ...CHARCOAL_SLATE,
    batch: "Batch 07 · 150 units",
    ...photos(productTrouserSlate, productTrouserSlateDetail),
  }),
  colourway("ribbed-moss-beanie", {
    slug: "ribbed-slate-beanie",
    sku: "CC-16",
    ...CHARCOAL_SLATE,
    batch: "Batch 07 · 200 units",
    ...photos(productBeanieSlate, productBeanieSlateDetail),
    description:
      "Knitted in the same Charcoal Slate as our heavyweight fleece so tones align cleanly. Seamless circular-knit crown with a double-folded rib cuff for cool Nordic mornings.",
  }),
];

export const PRODUCT_CATEGORIES: ReadonlyArray<"All" | ProductCategory> = [
  "All",
  "Tops",
  "Knitwear",
  "Bottoms",
  "Accessories",
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

/** Every colour of a silhouette, including the product itself. */
export function getColourways(product: Product): Product[] {
  return products.filter((p) => p.styleId === product.styleId);
}

export function getRelatedProducts(slug: string, limit = 3): Product[] {
  const current = getProductBySlug(slug);
  if (!current) return silhouettes.slice(0, limit);
  // One product per silhouette, in the same colour as the current piece where it exists.
  const others = silhouettes
    .filter((p) => p.styleId !== current.styleId)
    .map((p) => getColourways(p).find((c) => c.colorName === current.colorName) ?? p);
  return [
    ...others.filter((p) => p.category !== current.category),
    ...others.filter((p) => p.category === current.category),
  ].slice(0, limit);
}

/** Everyday words shoppers use that don't appear in the catalog copy. */
const STYLE_KEYWORDS: Record<string, string> = {
  tee: "t-shirt tshirt shirt top",
  hoodie: "hooded sweatshirt sweater jumper top",
  "fleece-pant": "pants trousers joggers sweatpants bottoms",
  tote: "bag shopper",
  overshirt: "shirt jacket shacket top",
  "crewneck-knit": "sweater jumper pullover top",
  trouser: "trousers pants chinos bottoms",
  beanie: "hat cap",
};

const COLOUR_KEYWORDS: Record<string, string> = {
  "Unbleached Bone": "white cream off-white",
  "Deep Moss": "green olive",
  "Charcoal Slate": "grey gray dark",
  "Raw Ecru": "cream beige natural",
  "Chalk Stone": "cream beige off-white",
  "Warm Sand": "beige tan khaki",
};

const toWords = (text: string) => text.toLowerCase().match(/[\p{L}\p{N}]+/gu) ?? [];

/** Matches products where every word of the query starts a word in the product's details. */
export function searchProducts(query: string): Product[] {
  const terms = toWords(query);
  if (terms.length === 0) return products;
  return products.filter((p) => {
    const words = toWords(
      [
        p.name,
        p.category,
        p.colorName,
        p.material,
        p.gsm,
        p.gsm.replace(/\s/g, ""),
        p.sku,
        STYLE_KEYWORDS[p.styleId],
        COLOUR_KEYWORDS[p.colorName],
      ].join(" "),
    );
    return terms.every((term) => words.some((word) => word.startsWith(term)));
  });
}

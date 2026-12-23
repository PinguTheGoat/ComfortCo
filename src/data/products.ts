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
import type { Product, ProductCategory } from "@/types";

export const products: Product[] = [
  {
    slug: "essential-tee",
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
    hoverImage: productHoodieDetail,
    images: [productBeanie, productHoodieDetail],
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

export function getRelatedProducts(slug: string, limit = 3): Product[] {
  const current = getProductBySlug(slug);
  const others = products.filter((p) => p.slug !== slug);
  if (!current) return others.slice(0, limit);
  const sameOrComplementary = [
    ...others.filter((p) => p.category !== current.category),
    ...others.filter((p) => p.category === current.category),
  ];
  return sameOrComplementary.slice(0, limit);
}

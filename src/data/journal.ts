import editorialAtelier from "@/assets/editorial-atelier.jpg";
import heroTexture from "@/assets/hero-texture.jpg";
import productHoodieDetail from "@/assets/product-hoodie-detail.jpg";
import productKnitDetail from "@/assets/product-knit-detail.jpg";
import type { JournalArticle } from "@/types";

export const journalArticles: JournalArticle[] = [
  {
    slug: "anatomy-of-380gsm-fleece",
    category: "Craft & Materials",
    title: "The Anatomy of 380 GSM Fleece: Why Density Dictates Longevity",
    subtitle:
      "Inside the tight-knit three-end looping that gives heavyweight cotton its quiet structure.",
    date: "November 2025",
    readTime: "5 min read",
    author: "Astrid Lindqvist · Textile Director",
    coverImage: productHoodieDetail,
    coverCaption: "380 GSM brushed-back organic cotton fleece, dyed in Deep Moss in Guimarães.",
    excerpt:
      "Most commercial hoodies clock in around 240 GSM — soft on day one, limp by month six. We deconstruct the three-end looping technique behind our signature 380 GSM Portuguese fleece.",
    pullQuote:
      "Weight alone is never enough; it is the tension between the face yarn and the brushed backing loop that keeps a silhouette standing.",
    sections: [
      {
        heading: "Why grams per square metre matter",
        paragraphs: [
          "Pick up a standard department-store sweatshirt and a 380 GSM garment side by side, and the difference is immediate before a single seam is inspected. Fabric weight, measured in grams per square metre, dictates how cloth hangs off the shoulder, resists torque at the hem, and recovers after hours of wear.",
          "Commercial fleece typically hovers between 220 and 260 GSM. To hit lower price points, mills spin shorter staple fibres at looser gauge settings and compensate with silicone softeners that wash out after three cycles.",
        ],
      },
      {
        heading: "Three-end construction in Guimarães",
        paragraphs: [
          "In northern Portugal, our partner mill knits our Moss Hoodie fabric on circular machines configured with three distinct yarn feeds: a fine combed organic face yarn for crisp surface clarity, a binding tie yarn, and a lofty backing yarn that is gently raised with carding rollers.",
          "Because the cotton fibres are long-staple and ring-spun, brushing creates dense air pockets for warmth without shedding pills across your shirt underneath.",
        ],
      },
      {
        heading: "Pre-shrunk before the first cut",
        paragraphs: [
          "Every roll is enzyme-washed and relaxed on tensionless dryers prior to pattern cutting. That extra step sacrifices roughly six percent of fabric yield, yet guarantees the collar, cuffs, and body length remain faithful from the first wear to the hundredth.",
        ],
      },
    ],
    relatedProductSlugs: ["moss-hoodie", "relaxed-fleece-pant"],
  },
  {
    slug: "anti-trend-permanent-wardrobe",
    category: "Philosophy",
    title: "Against Seasonal Churn: Building a Permanent Eight-Piece Wardrobe",
    subtitle: "Why ComfortCo refuses spring drops, winter clearances, and artificial scarcity.",
    date: "October 2025",
    readTime: "4 min read",
    author: "Henrik Holm · Co-Founder",
    coverImage: editorialAtelier,
    coverCaption:
      "Small-batch bolts of unbleached ecru, slate, and deep moss stacked in our partner atelier.",
    excerpt:
      "Fashion’s four-season calendar generates millions of tonnes of deadstock every year. Here is why we iterate eight permanent garments instead of chasing seasonal themes.",
    pullQuote:
      "A garment that needs a markdown every twelve weeks was never designed to be kept for twelve years.",
    sections: [
      {
        heading: "The hidden cost of constant newness",
        paragraphs: [
          "Modern apparel brands often design thirty to fifty percent more styles than they expect to sell at full price, baking markdowns into their margins from day one. That overproduction turns cotton, water, and skilled sewing hours into unsold inventory.",
          "When we started ComfortCo in Stockholm, we asked a simpler question: what if a studio only made the garments it genuinely wore every week, and spent its energy refining the collar rib, pocket depth, and yarn twist instead of inventing new themes?",
        ],
      },
      {
        heading: "Batch numbering over seasons",
        paragraphs: [
          "Rather than Spring/Summer or Autumn/Winter collections, every ComfortCo piece carries a batch number. Batch 07 represents our seventh production run of the same core patterns, produced in small runs of 150 to 300 units as stock depletes.",
          "Whenever a customer writes to tell us a sleeve cuff felt two millimetres tight or a pocket bag could sit deeper, that note goes directly into the next batch specification.",
        ],
      },
    ],
    relatedProductSlugs: ["essential-tee", "boxy-overshirt"],
  },
  {
    slug: "rain-fed-aegean-cotton",
    category: "Origins",
    title: "Field Notes: Rain-Fed Organic Cotton in the Aegean Valley",
    subtitle:
      "Tracing our raw fibre from family-owned parcels in western Turkey to Portuguese spinning frames.",
    date: "September 2025",
    readTime: "6 min read",
    author: "Astrid Lindqvist · Textile Director",
    coverImage: heroTexture,
    coverCaption: "Unbleached 12oz organic duck canvas before dyeing or optical brightening.",
    excerpt:
      "Water scarcity is cotton’s quiet crisis. We visited the generational collective cultivating our GOTS-certified fibre without synthetic irrigation or agrochemicals.",
    pullQuote:
      "Healthy organic soil acts like a sponge, holding winter rainfall deep enough for summer roots without a single drip pipe.",
    sections: [
      {
        heading: "Soil before fibre",
        paragraphs: [
          "Conventional cotton farming relies heavily on synthetic nitrogen and flood irrigation. Across our partner farms in the Aegean region, crop rotation with winter legumes replenishes soil organic matter naturally, allowing roots to draw moisture from seasonal rain alone.",
          "Harvesting happens only after autumn frosts dry the bolls naturally, avoiding chemical defoliants and preserving the natural waxy sheen of the cotton staple.",
        ],
      },
      {
        heading: "Full lot traceability",
        paragraphs: [
          "Every bale is tracked under Global Organic Textile Standard (GOTS) transaction certificates from ginning through spinning, knitting, and Oeko-Tex closed-loop dyeing in Guimarães, where 95 percent of process water is filtered and recirculated.",
        ],
      },
    ],
    relatedProductSlugs: ["canvas-tote", "pleated-wide-trouser"],
  },
  {
    slug: "washing-less-garment-care",
    category: "Care Guide",
    title: "Wash Less, Air More: Extending the Life of Heavy Organic Knits",
    subtitle:
      "Practical laundry rituals that keep combed cotton supple and colours deep for years.",
    date: "August 2025",
    readTime: "4 min read",
    author: "ComfortCo Atelier · Stockholm",
    coverImage: productKnitDetail,
    coverCaption:
      "7-gauge four-ply combed organic cotton knit photographed after twenty cold washes.",
    excerpt:
      "Most premature garment wear happens inside the tumble dryer, not on your shoulders. Four simple habits preserve fibre strength and colour depth.",
    pullQuote:
      "Heat is the enemy of natural elasticity; cold water and flat air drying do ninety percent of the preservation work.",
    sections: [
      {
        heading: "Airing between wears",
        paragraphs: [
          "Outer layers such as our Boxy Twill Overshirt and Ribbed Crewneck Knit rarely need washing after a single wear. Hanging a garment near an open window overnight releases trapped moisture and refreshes natural cotton fibres without mechanical abrasion.",
        ],
      },
      {
        heading: "Cold water, inside out, flat dry",
        paragraphs: [
          "When laundry day arrives, turn fleece and knits inside out, set the machine to 30°C with a low spin, and skip optical brighteners or fabric softeners — softeners coat fibres in film that reduces breathability.",
          "Skip the dryer altogether. Reshaping a tee or crewneck while damp on a flat drying rack prevents collar distortion and keeps seams true for a decade.",
        ],
      },
    ],
    relatedProductSlugs: ["ribbed-crewneck-knit", "ribbed-moss-beanie"],
  },
];

export function getArticleBySlug(slug: string): JournalArticle | undefined {
  return journalArticles.find((a) => a.slug === slug);
}

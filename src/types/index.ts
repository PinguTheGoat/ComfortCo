export type ProductCategory = "Tops" | "Bottoms" | "Knitwear" | "Accessories";

export interface GarmentMeasurement {
  chest?: number;
  length?: number;
  shoulder?: number;
  waist?: number;
  inseam?: number;
  width?: number;
}

export interface Product {
  slug: string;
  /** Shared by every colourway of the same silhouette. */
  styleId: string;
  sku: string;
  name: string;
  category: ProductCategory;
  price: number;
  colorName: string;
  colorHex: string;
  gsm: string;
  material: string;
  batch: string;
  origin: string;
  fitNote: string;
  image: string;
  hoverImage: string;
  images: string[];
  description: string;
  details: string[];
  care: string[];
  sizes: string[];
  measurements: Record<string, GarmentMeasurement>;
  featured?: boolean;
}

export interface CartItem {
  slug: string;
  name: string;
  price: number;
  size: string;
  colorName: string;
  image: string;
  quantity: number;
}

export interface JournalSection {
  heading?: string;
  paragraphs: string[];
}

export interface JournalArticle {
  slug: string;
  category: string;
  title: string;
  subtitle: string;
  date: string;
  readTime: string;
  author: string;
  coverImage: string;
  coverCaption: string;
  excerpt: string;
  pullQuote: string;
  sections: JournalSection[];
  relatedProductSlugs: string[];
}

export const APP_NAME = "ComfortCo.";
export const APP_TAGLINE = "Organic Essentials — Stockholm & Guimarães";
export const APP_DESCRIPTION =
  "GOTS-certified organic cotton garments designed in Stockholm and crafted in small batches in northern Portugal.";

export const ROUTES = {
  HOME: "/",
  COLLECTION: "/collection",
  ABOUT: "/about",
  JOURNAL: "/journal",
  JOURNAL_ARTICLE: (slug: string) => `/journal/${slug}`,
  CHECKOUT: "/checkout",
  PRODUCT: (slug: string) => `/product/${slug}`,
} as const;

export const CURRENCY_CODE = "EUR";
export const FREE_SHIPPING_THRESHOLD = 150;
export const STANDARD_SHIPPING_COST = 9;
export const EXPRESS_SHIPPING_COST = 18;

export const STORAGE_KEYS = {
  CART: "comfortco_cart_v2",
} as const;

const eurFormatter = new Intl.NumberFormat("en-IE", {
  style: "currency",
  currency: CURRENCY_CODE,
  maximumFractionDigits: 0,
});

export function formatPrice(amount: number): string {
  return eurFormatter.format(amount);
}

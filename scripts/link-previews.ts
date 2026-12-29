/**
 * Runs after `vite build`. Chat and social apps read a link's HTML without
 * running JavaScript, so each product and article gets its own copy of the app
 * shell with its title, description and photo filled in.
 */
import { mkdir, readdir } from "node:fs/promises";
import path from "node:path";
import { journalArticles } from "../src/data/journal";
import { products } from "../src/data/products";

const CLIENT_DIR = path.resolve(import.meta.dir, "../dist/client");
const DEFAULT_IMAGE = "/share.jpg";

// Set by Vercel at build time. Previews need absolute image addresses.
const domain = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const origin = domain ? `https://${domain}` : "";

const shell = await Bun.file(path.join(CLIENT_DIR, "_shell.html")).text();
const builtAssets = await readdir(path.join(CLIENT_DIR, "assets"));

/** Finds the hashed file the build made for a source photo. */
function builtImage(source: string) {
  const name = path.parse(source).name.replace(/-[a-z0-9]{8}$/, "");
  const file = builtAssets.find(
    (asset) => asset.startsWith(`${name}-`) && /^[\w-]{8}\.jpg$/.test(asset.slice(name.length + 1)),
  );
  if (!file) throw new Error(`No built image for ${source}`);
  return `/assets/${file}`;
}

const escapeHtml = (text: string) =>
  text.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

function setMeta(html: string, key: string, value: string) {
  const tag = new RegExp(`(<meta (?:name|property)="${key}" content=")[^"]*(")`);
  if (!tag.test(html)) throw new Error(`The app shell has no ${key} tag`);
  return html.replace(tag, (_, start, end) => start + escapeHtml(value) + end);
}

function withPreview(title: string, description: string, image: string) {
  let html = shell.replace(/<title>[^<]*<\/title>/, () => `<title>${escapeHtml(title)}</title>`);
  for (const key of ["og:title", "twitter:title"]) html = setMeta(html, key, title);
  for (const key of ["description", "og:description", "twitter:description"]) {
    html = setMeta(html, key, description);
  }
  for (const key of ["og:image", "twitter:image"]) html = setMeta(html, key, origin + image);
  return html;
}

async function writePage(route: string, html: string) {
  const dir = path.join(CLIENT_DIR, route);
  await mkdir(dir, { recursive: true });
  await Bun.write(path.join(dir, "index.html"), html);
}

for (const product of products) {
  await writePage(
    `product/${product.slug}`,
    withPreview(
      `${product.name} in ${product.colorName} — ComfortCo.`,
      product.description,
      builtImage(product.image),
    ),
  );
}
for (const article of journalArticles) {
  await writePage(
    `journal/${article.slug}`,
    withPreview(`${article.title} — ComfortCo. Journal`, article.excerpt, DEFAULT_IMAGE),
  );
}

let fallback = shell;
for (const key of ["og:image", "twitter:image"]) {
  fallback = setMeta(fallback, key, origin + DEFAULT_IMAGE);
}
await Bun.write(path.join(CLIENT_DIR, "_shell.html"), fallback);

console.log(`Link previews: ${products.length} products, ${journalArticles.length} articles`);

import fs from "node:fs";
import path from "node:path";

const baseUrl = process.env.SITE_URL || "https://coloratlasworld.com";
const generatedDate = new Date().toISOString().slice(0, 10);
const root = path.resolve(import.meta.dirname, "..");
const countries = JSON.parse(fs.readFileSync(path.join(root, "data/countries.json"), "utf8"));

const urls = [
  { loc: `${baseUrl}/`, priority: "1.0", changefreq: "daily" },
  ...countries.map((country) => ({
    loc: `${baseUrl}/countries/${country.slug}`,
    priority: "0.8",
    changefreq: "monthly",
  })),
];

const sitemap = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...urls.map((url) => [
    "  <url>",
    `    <loc>${url.loc}</loc>`,
    `    <lastmod>${generatedDate}</lastmod>`,
    `    <changefreq>${url.changefreq}</changefreq>`,
    `    <priority>${url.priority}</priority>`,
    "  </url>",
  ].join("\n")),
  "</urlset>",
].join("\n") + "\n";

fs.mkdirSync(path.join(root, "public"), { recursive: true });
fs.writeFileSync(path.join(root, "public/sitemap.xml"), sitemap);
fs.writeFileSync(path.join(root, "public/sitemap-countries.xml"), sitemap);
fs.writeFileSync(path.join(root, "public/sitemap-index.xml"), [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  "  <sitemap>",
  `    <loc>${baseUrl}/sitemap-countries.xml</loc>`,
  `    <lastmod>${generatedDate}</lastmod>`,
  "  </sitemap>",
  "</sitemapindex>",
].join("\n") + "\n");

console.log(`Generated ${urls.length} sitemap URLs for ${baseUrl}.`);
